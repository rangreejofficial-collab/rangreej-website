import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CommissionForm } from "@/components/commission-form";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Custom Fabric Painting & Bespoke Dupattas",
  description:
    "Request a bespoke hand-painted dupatta from Rangreej. Choose fabric, base colour and a floral or botanical theme; customization is available across Pakistan.",
};

const included = [
  {
    title: "A sketch before the silk",
    copy: "Layout options mapped to your drape, so the motif falls where you want it.",
  },
  {
    title: "Hand-painted swatches",
    copy: "Real pigment on your chosen fabric, posted to you for approval.",
  },
  {
    title: "One artist, start to finish",
    copy: "The same hand stretches, paints, sets and signs your piece.",
  },
];

const faqs = [
  {
    question: "How long does a commission take?",
    answer:
      "Delivery is available all over Pakistan in 10 to 12 days. We will confirm the expected dispatch date when your order is discussed.",
  },
  {
    question: "Can I send my own fabric?",
    answer:
      "Yes. We accept client fabric after a wash-and-test swatch. Contact us on WhatsApp and we will guide you through the fabric handover process.",
  },
  {
    question: "How does payment work?",
    answer:
      "Pricing and delivery details are confirmed personally before your order is finalized.",
  },
];

export default function CustomPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-20">
          <div>
            <p className="eyebrow">Custom orders · Pakistan-wide delivery</p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.4vw,4rem)] font-light leading-[1.05] text-plum">
              A dupatta painted
              <span className="block italic text-plum-soft">for your story</span>
            </h1>
            <p className="mt-6 max-w-md text-[0.96rem] leading-relaxed text-espresso/70">
              Share your preferred fabric, colours, motif and occasion. We will discuss the design,
              price and delivery details with you before confirming your custom order.
            </p>
            <Link href="#commission" className="btn-primary mt-8">
              Begin your commission
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush">
            <Image
              src="/images/dupatta-custom.jpg"
              alt="Bespoke blush lawn dupatta painted with a floral crest"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 46vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="commission" className="border-t border-plum/10 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">What is included</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight">
              From an idea to an heirloom
            </h2>
            <div className="mt-8 divide-y divide-plum/10 border-t border-plum/10">
              {included.map((item) => (
                <div key={item.title} className="py-4">
                  <h3 className="font-display text-xl text-plum">{item.title}</h3>
                  <p className="mt-1 text-[0.84rem] leading-relaxed text-espresso/65">{item.copy}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-xs font-display text-lg italic leading-snug text-plum-soft">
              &ldquo;Send a photograph of the flower, not a description. The colours will follow.&rdquo;
            </p>
          </div>

          <CommissionForm />
        </div>
      </section>

      <section className="border-t border-plum/10 bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="eyebrow">Good to know</p>
          <div className="mt-6 divide-y divide-plum/10 border-t border-plum/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="font-display text-lg text-plum">{faq.question}</span>
                  <span className="text-brass transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-espresso/70">{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm text-espresso/65">
            Something unusual in mind?{" "}
            <Link
              href="/contact"
              className="text-plum underline decoration-brass/50 underline-offset-4"
            >
              Write to the studio
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
