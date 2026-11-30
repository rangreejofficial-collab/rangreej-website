import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "The Studio & Our Story",
  description:
    "Rangreej began with a single brush, a length of chiffon and a grandmother's rose garden. Discover our hand-painted dupattas and custom fabric art.",
};

const values = [
  {
    title: "One pair of hands",
    copy: "Each piece is painted by a single artist from sketch to signature, so the whole length shares one rhythm of hand.",
  },
  {
    title: "Colour with integrity",
    copy: "Fabric pigments, no shortcuts. We would rather paint fewer pieces than compromise how colour lives in cloth.",
  },
  {
    title: "Made to be kept",
    copy: "Heirloom thinking shapes everything — from the hand-rolled edges to the muslin sleeve your dupatta travels in.",
  },
];


export default function AboutPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-20">
          <div>
            <p className="eyebrow">The Rangreej studio</p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.4vw,4rem)] font-light leading-[1.05] text-plum">
              A quiet room,
              <span className="block italic text-plum-soft">a patient brush</span>
            </h1>
            <p className="mt-6 max-w-md text-[0.96rem] leading-relaxed text-espresso/70">
              Rangreej celebrates the art of hand-painted dupattas, bringing traditional inspiration
              together with fresh colours and modern design. Each piece is created with care, and
              customisation is available for customers who want something personal.
            </p>
            <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-espresso/65">
              Our tagline says it best: Rang Boly Andaz Mehky.
            </p>
            <Link href="/dupattas" className="btn-primary mt-8">
              See the collection
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
            <Image
              src="/images/studio.jpg"
              alt="Inside the Rangreej studio: brushes, pigments and stretched fabric in afternoon light"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 46vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-plum/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow">What we hold to</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight">
                Three quiet convictions
              </h2>
              <blockquote className="mt-8 border-l border-brass/40 pl-5 font-display text-xl italic leading-relaxed text-plum">
                &ldquo;We are not printing a pattern. We are remembering a garden onto cloth.&rdquo;
              </blockquote>
              <p className="mt-3 pl-5 text-[0.6rem] uppercase tracking-[0.2em] text-brass">
                Founder, Rangreej
              </p>
            </div>

            <div>
              <div className="divide-y divide-plum/10 border-t border-plum/10">
                {values.map((value) => (
                  <div key={value.title} className="py-5">
                    <h3 className="font-display text-xl text-plum">{value.title}</h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-espresso/65">
                      {value.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>


          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link href="/custom" className="btn-primary">
              Begin a commission
            </Link>
            <Link href="/process" className="btn-ghost">
              See how we paint
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
