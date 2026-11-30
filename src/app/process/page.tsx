import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Our Process — Hand-painting & Pigments",
  description:
    "Inside the Rangreej process: sketches, stretched fabric, colour-fast pigments, fine brushwork, heat-setting and the gentle care a hand-painted dupatta needs.",
};

const stages = [
  {
    number: "01",
    title: "Sketch & fabric",
    copy: "We begin with the occasion and the drape, then draw three layouts to scale. The fabric is washed, dried and pinned onto a wooden frame — taut enough for a steady line, loose enough that the weave can still breathe.",
    image: "/images/studio.jpg",
    alt: "The Rangreej studio table with brushes, pigments and stretched fabric",
  },
  {
    number: "02",
    title: "Pigments & swatches",
    copy: "Fabric-specific pigments are mixed thin so colour settles into the fibre rather than sitting on top. Every palette is tested on a swatch of the same cloth before it touches your piece.",
    image: "/images/artisan.jpg",
    alt: "Artisan hands painting botanical leaves onto stretched cream silk",
  },
  {
    number: "03",
    title: "The brushwork",
    copy: "Fine liners for petal edges, flat brushes for washes, a dry brush for the softest veins. A bridal length can take twelve sittings — we stop when the hand tires, never earlier.",
    image: "/images/dupatta-floral.jpg",
    alt: "Hand-painted floral chiffon dupatta with dusty rose blooms",
  },
  {
    number: "04",
    title: "Heat-set & muslin",
    copy: "Once dry, the piece is heat-set in small sections at controlled temperature, edges hand-rolled and signed with our brass seal. It rests in a muslin sleeve with a numbered care card.",
    image: "/images/dupatta-silk.jpg",
    alt: "Champagne silk dupatta painted with mauve peonies and gold linework",
  },
];

const care = [
  { title: "Wash cold, alone", copy: "Hand wash in cool water with a mild soap. Never soak for long." },
  { title: "Never wring", copy: "Press water out between two cotton towels instead of twisting." },
  { title: "Shade, inside out", copy: "Dry flat or line-dry in shade; direct sun fades even set colour." },
  { title: "Steam, don't press", copy: "Steam from the reverse, or iron low through a muslin cloth." },
];

export default function ProcessPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 lg:pb-16">
          <p className="eyebrow">The making</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4rem)] font-light leading-[1.05] text-plum">
              Painted, set,
              <span className="block italic text-plum-soft">softly wrapped</span>
            </h1>
            <p className="max-w-sm text-[0.94rem] leading-relaxed text-espresso/70">
              Four stages, none of them hurried — and the gentle habits that keep a painted dupatta
              beautiful for decades.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-plum/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-5 sm:px-8 lg:space-y-20">
          {stages.map((stage, index) => (
            <div
              key={stage.number}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? "lg:[&>figure]:order-2" : ""
              }`}
            >
              <figure className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-blush">
                <Image
                  src={stage.image}
                  alt={stage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </figure>
              <div>
                <p className="text-[0.6rem] uppercase tracking-[0.2em] text-brass">{stage.number}</p>
                <h2 className="mt-2 font-display text-[clamp(1.7rem,3.2vw,2.3rem)] leading-tight">
                  {stage.title}
                </h2>
                <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-espresso/70">
                  {stage.copy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-plum/10 bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="eyebrow">The care ritual</p>
          <h2 className="mt-3 max-w-lg font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight">
            Four gentle habits
          </h2>
          <div className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {care.map((item, index) => (
              <div key={item.title} className="border-t border-brass/35 pt-4">
                <p className="text-[0.6rem] uppercase tracking-[0.2em] text-brass">0{index + 1}</p>
                <h3 className="mt-2 font-display text-xl text-plum">{item.title}</h3>
                <p className="mt-1.5 text-[0.83rem] leading-relaxed text-espresso/65">{item.copy}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-plum/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-2xl leading-snug text-plum">
              Want this painted for you?
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/custom" className="btn-primary">
                Request custom painting
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dupattas" className="btn-ghost">
                View dupattas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
