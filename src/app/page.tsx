import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import { ProductGrid } from "@/components/product-grid";
import { CommissionForm } from "@/components/commission-form";
import { ArrowRight } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hand-painted dupattas by Rangreej",
  description:
    "Rangreej paints dupattas by hand in chiffon, organza and silk. Explore the collection or request a custom design.",
};

const craftPoints = [
  {
    title: "Painted, never printed",
    copy: "Every motif is placed by hand on stretched cloth. No screens, no repeats.",
  },
  {
    title: "Colour-fast pigments",
    copy: "Fabric pigments layered thin and heat-set into the weave, so colour stays soft.",
  },
  {
    title: "Gentle care",
    copy: "Hand wash cold, dry in shade, never wring. Painted cloth asks for tenderness.",
  },
];

export default async function HomePage() {
  const products = await getProducts();

  return (
    <>
      {/* Hero */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <p className="eyebrow">Hand-painted dupattas · Pakistan-wide delivery</p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,5.6vw,4.2rem)] font-light leading-[1.05] text-plum">
              Hand-painted dupattas,
              <span className="block italic text-plum-soft">made slowly.</span>
            </h1>
            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-espresso/70">
              Floral motifs painted petal by petal onto chiffon, organza and silk. Each piece is one
              of one — never printed, never repeated.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/dupattas" className="btn-primary">
                Explore dupattas
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/custom" className="btn-ghost">
                Request custom painting
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.16em] text-espresso/50">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-plum" />
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-rose" />
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sage" />
              <span className="ml-1">Plum · Rose · Sage pigments</span>
            </div>
          </div>

          <div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush">
              <Image
                src="/images/hero.jpg"
                alt="An artisan hand-painting plum and dusty rose florals onto a sheer ivory dupatta"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-[0.62rem] uppercase tracking-[0.18em] text-muted">
              On the frame — gulab &amp; wild rose
            </p>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">The collection</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.7rem)] leading-tight">
                Recent pieces
              </h2>
            </div>
            <Link
              href="/dupattas"
              className="group inline-flex shrink-0 items-center gap-2 pb-1 text-[0.64rem] font-medium uppercase tracking-[0.16em] text-plum"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
          <ProductGrid products={products} limit={3} />
        </div>
      </section>

      {/* Craft */}
      <section className="border-y border-plum/10 bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
            <Image
              src="/images/detail.jpg"
              alt="Macro detail of plum and rose pigment brushstrokes on chiffon"
              fill
              sizes="(max-width: 1024px) 90vw, 46vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">The art of Rangreej</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.7rem)] leading-tight">
              A quiet, unhurried craft
            </h2>
            <dl className="mt-8 divide-y divide-plum/10 border-t border-plum/10">
              {craftPoints.map((point) => (
                <div key={point.title} className="py-4">
                  <dt className="flex items-center gap-2 font-display text-xl text-plum">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    {point.title}
                  </dt>
                  <dd className="mt-1 pl-3.5 text-[0.85rem] leading-relaxed text-espresso/65">
                    {point.copy}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href="/process"
              className="group mt-6 inline-flex items-center gap-2 text-[0.64rem] font-medium uppercase tracking-[0.16em] text-plum"
            >
              How a piece is made
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Commission */}
      <section className="bg-blush/35 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Custom orders</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.7rem)] leading-tight">
              Your story,
              <br />
              <span className="italic text-plum-soft">painted in pigment</span>
            </h2>
            <p className="mt-5 max-w-sm text-[0.92rem] leading-relaxed text-espresso/70">
              A dupatta for a nikkah, a birth, a return home. Share the flowers and colours that
              matter and we will paint them into cloth.
            </p>
            <ul className="mt-7 space-y-2 text-[0.83rem] text-espresso/65">
              <li>Customization available</li>
              <li>Delivery all over Pakistan</li>
              <li>Delivery in 10 to 12 days</li>
            </ul>
          </div>
          <CommissionForm />
        </div>
      </section>
    </>
  );
}
