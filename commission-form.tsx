"use client";

import { useState } from "react";
import { BASE_COLORS, FABRICS, OCCASIONS, THEMES } from "@/lib/constants";
import { ArrowRight } from "@/components/icons";
import { SITE } from "@/lib/constants";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  fabric: FABRICS[0],
  baseColor: BASE_COLORS[0],
  theme: THEMES[0],
  occasion: OCCASIONS[0],
  timeline: "",
  notes: "",
};

export function CommissionForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [reference, setReference] = useState<string | null>(null);

  const update = (key: keyof typeof initialForm) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("saving");
    try {
      const response = await fetch("/api/commissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as { ok?: boolean; id?: number };
      if (!response.ok || !payload.ok) throw new Error("failed");
      setReference(payload.id ? `RNG-C${String(payload.id).padStart(4, "0")}` : null);
      setStatus("done");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-[1.75rem] border border-brass/30 bg-blush/70 p-8 text-center sm:p-12">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sage text-linen">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-3xl">Your commission is noted</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-espresso/75">
          Thank you for sharing your idea. We will contact you to discuss the design, pricing and delivery details before confirming your custom order.
        </p>
        {reference ? (
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-brass">Reference {reference}</p>
        ) : null}
        <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-6">
          Request another piece
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-[1.75rem] border border-plum/10 bg-linen p-6 shadow-card sm:p-8"
    >
      <div>
        <p className="eyebrow">Commission enquiry</p>
        <h3 className="mt-2 font-display text-3xl leading-tight">Paint something of your own</h3>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="commission-name">Your name</label>
          <input id="commission-name" required value={form.name} onChange={update("name")} className="field" placeholder="Your full name" />
        </div>
        <div>
          <label className="label" htmlFor="commission-email">Email</label>
          <input id="commission-email" type="email" required value={form.email} onChange={update("email")} className="field" placeholder="you@email.com" />
        </div>
        <div>
          <label className="label" htmlFor="commission-phone">Phone / WhatsApp</label>
          <input id="commission-phone" value={form.phone} onChange={update("phone")} className="field" placeholder="Optional" />
        </div>
        <div>
          <label className="label" htmlFor="commission-fabric">Fabric</label>
          <select id="commission-fabric" value={form.fabric} onChange={update("fabric")} className="field">
            {FABRICS.map((fabric) => (
              <option key={fabric} value={fabric}>{fabric}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="commission-base">Base colour</label>
          <select id="commission-base" value={form.baseColor} onChange={update("baseColor")} className="field">
            {BASE_COLORS.map((color) => (
              <option key={color} value={color}>{color}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="commission-theme">Theme</label>
          <select id="commission-theme" value={form.theme} onChange={update("theme")} className="field">
            {THEMES.map((theme) => (
              <option key={theme} value={theme}>{theme}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="commission-occasion">Occasion</label>
          <select id="commission-occasion" value={form.occasion} onChange={update("occasion")} className="field">
            {OCCASIONS.map((occasion) => (
              <option key={occasion} value={occasion}>{occasion}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="commission-timeline">Needed by</label>
          <input id="commission-timeline" type="date" value={form.timeline} onChange={update("timeline")} className="field" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="commission-notes">Notes for the artist</label>
          <textarea
            id="commission-notes"
            rows={4}
            value={form.notes}
            onChange={update("notes")}
            className="field resize-none"
            placeholder="A flower from your grandmother's garden, initials, a wedding date, colours you love…"
          />
        </div>
      </div>

      {status === "error" ? (
        <p className="mt-4 rounded-lg bg-blush px-4 py-3 text-xs text-plum-soft">
          Something slipped on our side. Please try again or contact us at Rangreejofficial@gmail.com.
        </p>
      ) : null}

      <a href={`${SITE.whatsapp}?text=${encodeURIComponent(["Assalam-o-Alaikum Rangreej! I would like a custom dupatta.", `Name: ${form.name}`, `Email: ${form.email}`, `Phone: ${form.phone}`, `Fabric: ${form.fabric}`, `Base colour: ${form.baseColor}`, `Theme: ${form.theme}`, `Occasion: ${form.occasion}`, `Needed by: ${form.timeline}`, `Notes: ${form.notes}`].join("\n"))}`} target="_blank" rel="noreferrer" className="btn-ghost mt-5 w-full">Ask about customisation on WhatsApp</a>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          No payment now. We confirm palette, price and timeline together.
        </p>
        <button type="submit" disabled={status === "saving"} className="btn-primary disabled:opacity-60">
          {status === "saving" ? "Sending…" : "Send commission"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
