import { db, isDatabaseConfigured } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { getProducts } from "@/lib/products";
import { makeReference } from "@/lib/format";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!isDatabaseConfigured) return Response.json({ ok: false, error: "Orders are not yet connected. Please use WhatsApp ordering." }, { status: 503 });
  let body: Record<string, unknown>;
  try { body = await request.json() as Record<string, unknown>; } catch { return Response.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  const clean = (v: unknown) => typeof v === "string" ? v.trim() : "";
  const name = clean(body.name), phone = clean(body.phone), address = clean(body.address), city = clean(body.city), province = clean(body.province), note = clean(body.note);
  const rawItems = Array.isArray(body.items) ? body.items as Array<Record<string, unknown>> : [];
  if (!name || !phone || !address || !city || !province || !rawItems.length) return Response.json({ ok: false, error: "Please complete all required delivery details." }, { status: 400 });
  const catalog = await getProducts();
  const items = rawItems.map((item) => {
    const slug = clean(item.slug); const product = catalog.find((p) => p.slug === slug);
    const quantity = Math.min(9, Math.max(1, Math.round(Number(item.quantity) || 1)));
    return product ? { productSlug: product.slug, productName: product.name, price: product.price, quantity } : null;
  }).filter((item): item is NonNullable<typeof item> => Boolean(item));
  if (!items.length || items.length !== rawItems.length) return Response.json({ ok: false, error: "One or more products could not be verified. Refresh and try again." }, { status: 400 });
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const reference = makeReference();
  try {
    await db.transaction(async (tx) => {
      const [order] = await tx.insert(orders).values({ reference, customerName: name, phone, address, city, province, note: note || null, subtotal }).returning({ id: orders.id });
      await tx.insert(orderItems).values(items.map((item) => ({ ...item, orderId: order.id })));
    });
    return Response.json({ ok: true, reference, subtotal });
  } catch {
    return Response.json({ ok: false, error: "We could not save this order. Please place it through WhatsApp." }, { status: 500 });
  }
}
