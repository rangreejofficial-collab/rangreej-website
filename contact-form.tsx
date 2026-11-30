"use client";

import { useState } from "react";
import { ArrowRight, Sparkle } from "@/components/icons";
import { SITE } from "@/lib/constants";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "General enquiry", message: "" });
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("saving");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("failed");
      setStatus("done");
      setForm({ name: "", email: "", subject: "General enquiry", message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-[1.5rem] border border-brass/30 bg-blush/60 p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-plum text-linen">
          <Sparkle className="h-5 w-5" />
        </span>
        <h3 className="mt-4 font-display text-2xl">Your note has reached the studio</h3>
        <p className="mt-2 text-sm leading-relaxed text-espresso/75">
          Thank you for contacting Rangreej. We will get back to you as soon as possible.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-5">
          Write another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-[1.5rem] border border-plum/10 bg-linen p-6 shadow-card sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="field"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="label" htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            className="field"
            placeholder="you@email.com"
          />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="contact-subject">What is this about?</label>
        <select
          id="contact-subject"
          value={form.subject}
          onChange={(event) => setForm({ ...form, subject: event.target.value })}
          className="field"
        >
          <option>General enquiry</option>
          <option>Custom commission</option>
          <option>Order / shipping</option>
          <option>Press &amp; styling</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="contact-message">Your note</label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          className="field resize-none"
          placeholder="Tell us about the occasion, the fabric, the flower you have in mind…"
        />
      </div>
      {status === "error" ? (
        <p className="rounded-lg bg-blush px-4 py-3 text-xs text-plum-soft">
          Something slipped. Please try again, or email Rangreejofficial@gmail.com.
        </p>
      ) : null}
      <a href={`${SITE.whatsapp}?text=${encodeURIComponent(["Assalam-o-Alaikum Rangreej!", `Name: ${form.name}`, `Email: ${form.email}`, `Subject: ${form.subject}`, `Message: ${form.message}`].join("\n"))}`} target="_blank" rel="noreferrer" className="btn-ghost w-full">Send via WhatsApp instead</a>
      <button type="submit" disabled={status === "saving"} className="btn-primary w-full disabled:opacity-60">
        {status === "saving" ? "Sending…" : "Send your note"}
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="text-center text-[0.7rem] text-muted">
        No newsletters unless you ask. Just a reply from a person.
      </p>
    </form>
  );
}
