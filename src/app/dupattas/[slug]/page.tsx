import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { AddToBagButton } from "@/components/add-to-bag-button";
import { ProductGrid } from "@/components/product-grid";
import { WhatsAppOrderButton } from "@/components/whatsapp-order-button";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: `${product.name} — ${product.fabric} Dupatta`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const all = await getProducts();
  const related = all.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="bg-cream pb-16 pt-10 sm:pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[0.58rem] uppercase tracking-[0.2em] text-muted"
          >
            <Link href="/" className="transition hover:text-plum">Home</Link>
            <span className="text-brass">/</span>
            <Link href="/dupattas" className="transition hover:text-plum">Dupattas</Link>
            <span className="text-brass">/</span>
            <span className="text-plum">{product.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush">
              <Image
                src={product.imageUrl}
                alt={`${product.name} hand-painted ${product.fabric.toLowerCase()} dupatta`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div className="lg:pt-4">
              <p className="eyebrow">{product.category}</p>
              <h1 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.2rem)] font-light leading-[1.05]">
                {product.name}
              </h1>
              <p className="mt-2 font-display text-lg italic text-plum-soft">{product.motif}</p>

              <p className="mt-5 font-display text-2xl text-plum">
                {formatPrice(product.price)}
                <span className="ml-3 align-middle font-sans text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  PKR
                </span>
              </p>

              <p className="mt-5 text-[0.92rem] leading-relaxed text-espresso/72">
                {product.description}
              </p>

              <dl className="mt-7 divide-y divide-plum/10 border-y border-plum/10 text-sm">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-espresso/55">Fabric</dt>
                  <dd className="text-plum">{product.fabric}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-espresso/55">Edition</dt>
                  <dd className="text-plum">{product.edition}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-espresso/55">Technique</dt>
                  <dd className="text-plum">Hand-painted pigment</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-espresso/55">Making time</dt>
                  <dd className="text-plum">
                    {product.edition.toLowerCase().includes("made") ? "12–15 days" : "Ready to ship"}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <AddToBagButton product={product} />
                <WhatsAppOrderButton product={product} className="w-full sm:w-auto" />
                <Link href="/custom" className="btn-ghost w-full sm:w-auto">
                  Ask for a variation
                </Link>
              </div>
              <p className="mt-3 text-[0.72rem] leading-relaxed text-muted">
                Choose either website checkout or WhatsApp ordering. Delivery all over Pakistan in 10–12 days. No online payment required.
              </p>

              <ul className="mt-7 space-y-2 border-t border-plum/10 pt-5">
                {product.details.map((detail) => (
                  <li key={detail} className="flex gap-2.5 text-[0.83rem] leading-relaxed text-espresso/70">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass" />
                    {detail}
                  </li>
                ))}
              </ul>

              <div className="mt-6 divide-y divide-plum/10 border-t border-plum/10">
                {[
                  {
                    title: "Care",
                    body: "Hand wash cold and separately with a mild soap. Do not wring, bleach or tumble dry. Dry in shade, inside out.",
                  },
                  {
                    title: "Shipping & gifting",
                    body: "Delivery is available all over Pakistan within 10–12 days. We will confirm dispatch details with you on WhatsApp.",
                  },
                ].map((item) => (
                  <details key={item.title} className="group py-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[0.66rem] font-medium uppercase tracking-[0.16em] text-plum">
                      {item.title}
                      <span className="text-brass transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-espresso/70">{item.body}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-plum/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-9 flex items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] leading-tight">
              More pieces
            </h2>
            <Link
              href="/dupattas"
              className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-plum"
            >
              View all
            </Link>
          </div>
          <ProductGrid products={related} />
        </div>
      </section>
    </>
  );
}
