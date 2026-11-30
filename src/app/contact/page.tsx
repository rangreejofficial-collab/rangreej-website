import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Mail, MapPin, Phone } from "@/components/icons";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact the Studio",
  description:
    "Contact Rangreej about hand-painted dupattas, customization, orders or delivery across Pakistan.",
};

export default function ContactPage() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8">
        <p className="eyebrow">Say hello</p>
        <h1 className="mt-4 max-w-xl font-display text-[clamp(2.5rem,5.4vw,4rem)] font-light leading-[1.05] text-plum">
          A studio that <span className="italic text-plum-soft">writes back</span>
        </h1>
        <p className="mt-5 max-w-md text-[0.94rem] leading-relaxed text-espresso/70">
          Questions about a piece, a commission, or caring for painted fabric — send a note and we
          will reply, usually within a working day.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <ContactForm />

          <div className="lg:pt-2">
            <ul className="space-y-5 border-t border-plum/10 pt-6 text-sm text-espresso/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <span>
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <a href={`mailto:${SITE.email}`} className="hover:text-plum">
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-plum">
                  {SITE.phone}
                </a>
              </li>
              <li className="pl-7 text-xs text-muted">{SITE.hours}</li>
            </ul>

            <a href={`${SITE.whatsapp}?text=${encodeURIComponent("Assalam-o-Alaikum Rangreej! I would like to ask about your dupattas and custom orders.")}`} target="_blank" rel="noreferrer" className="btn-primary mt-7">Chat on WhatsApp</a>

            <div className="mt-8 border-t border-plum/10 pt-6">
              <p className="font-display text-xl leading-snug text-plum">
                Prefer to begin with a commission?
              </p>
              <Link
                href="/custom"
                className="mt-2 inline-block text-[0.64rem] font-medium uppercase tracking-[0.16em] text-plum underline decoration-brass/50 underline-offset-4"
              >
                Use the commission form
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
