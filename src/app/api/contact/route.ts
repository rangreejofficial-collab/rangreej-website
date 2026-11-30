import { isDatabaseConfigured } from "@/db";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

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
  const message = text(body.message);

  if (!name || !email || !message) {
    return Response.json(
      { ok: false, error: "Name, email and a note are required." },
      { status: 400 },
    );
  }

  try {
    await db.insert(contactMessages).values({
      name,
      email,
      subject: text(body.subject, "General enquiry") || "General enquiry",
      message,
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "Could not send message." }, { status: 500 });
  }
}
