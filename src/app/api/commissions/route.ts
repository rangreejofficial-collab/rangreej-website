import { isDatabaseConfigured } from "@/db";
import { db } from "@/db";
import { commissions } from "@/db/schema";
import { desc } from "drizzle-orm";

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured) return Response.json({ ok: false, error: "Database is not connected yet. Please contact us on WhatsApp." }, { status: 503 });
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const name = text(body.name);
  const email = text(body.email);
  const fabric = text(body.fabric);
  const baseColor = text(body.baseColor);
  const theme = text(body.theme);

  if (!name || !email || !fabric || !baseColor || !theme) {
    return Response.json(
      { ok: false, error: "Please share your name, email, fabric, base colour and theme." },
      { status: 400 },
    );
  }

  try {
    const [row] = await db
      .insert(commissions)
      .values({
        name,
        email,
        phone: text(body.phone) || null,
        fabric,
        baseColor,
        theme,
        occasion: text(body.occasion) || null,
        timeline: text(body.timeline) || null,
        notes: text(body.notes) || null,
      })
      .returning({ id: commissions.id });

    return Response.json({ ok: true, id: row.id });
  } catch {
    return Response.json({ ok: false, error: "Could not save commission." }, { status: 500 });
  }
}

export async function GET() {
  if (!isDatabaseConfigured) return Response.json({ ok: false, error: "Database is not connected." }, { status: 503 });
  try {
    const rows = await db
      .select({
        id: commissions.id,
        fabric: commissions.fabric,
        theme: commissions.theme,
        createdAt: commissions.createdAt,
      })
      .from(commissions)
      .orderBy(desc(commissions.createdAt))
      .limit(20);
    return Response.json({ ok: true, count: rows.length });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
