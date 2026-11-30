import { isDatabaseConfigured } from "@/db";
import { db } from "@/db";
import { inquiries, inquiryItems } from "@/db/schema";
import { makeReference } from "@/lib/format";

type IncomingItem = {
  slug?: unknown;
  name?: unknown;
  price?: unknown;
  quantity?: unknown;
};

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  note?: unknown;
  items?: unknown;
};

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured) return Response.json({ ok: false, error: "Database is not connected yet. Please contact us on WhatsApp." }, { status: 503 });
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const name = text(body.name);
  const email = text(body.email);
  const rawItems = Array.isArray(body.items) ? (body.items as IncomingItem[]) : [];

  if (!name || !email || rawItems.length === 0) {
    return Response.json(
      { ok: false, error: "Name, email and at least one piece are required." },
      { status: 400 },
    );
  }

  const items = rawItems
    .map((item) => ({
      productSlug: text(item.slug),
      productName: text(item.name),
      price: Math.max(0, Math.round(Number(item.price) || 0)),
      quantity: Math.min(9, Math.max(1, Math.round(Number(item.quantity) || 1))),
    }))
    .filter((item) => item.productSlug && item.productName);

  if (items.length === 0) {
    return Response.json({ ok: false, error: "No valid pieces in enquiry." }, { status: 400 });
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const reference = makeReference();

  try {
    const [inquiry] = await db
      .insert(inquiries)
      .values({
        reference,
        customerName: name,
        email,
        phone: text(body.phone) || null,
        note: text(body.note) || null,
        subtotal,
      })
      .returning({ id: inquiries.id, reference: inquiries.reference });

    await db.insert(inquiryItems).values(
      items.map((item) => ({
        inquiryId: inquiry.id,
        productSlug: item.productSlug,
        productName: item.productName,
        price: item.price,
        quantity: item.quantity,
      })),
    );

    return Response.json({ ok: true, reference: inquiry.reference, subtotal });
  } catch {
    return Response.json({ ok: false, error: "Could not save enquiry." }, { status: 500 });
  }
}
