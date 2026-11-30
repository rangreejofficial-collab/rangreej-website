import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/products";
import { ProductGrid } from "@/components/product-grid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Dupatta Collection",
  description:
    "Hand-painted dupattas in chiffon, organza, pure silk and lawn — floral, festive, botanical and custom designs, delivered all over Pakistan.",
};

export default async function DupattasPage() {
  const products = await getProducts();

  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8">
          <p className="eyebrow">The collection · {products.length} pieces</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4rem)] font-light leading-[1.05] text-plum">
              Dupattas painted
              <span className="block italic text-plum-soft">one at a time</span>
            </h1>
            <p className="max-w-sm text-[0.94rem] leading-relaxed text-espresso/70">
              Explore hand-painted dupattas with customization available. Delivery across Pakistan takes 10 to 12 days. Each piece
              is one of one — when it finds its person, it is gone.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-plum/10 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ProductGrid products={products} showFilters />

          <div className="mt-16 flex flex-col gap-4 border-t border-plum/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-xl leading-snug text-plum">
              Have something particular in mind?
            </p>
            <Link
              href="/custom"
              className="text-[0.64rem] font-medium uppercase tracking-[0.16em] text-plum underline decoration-brass/50 underline-offset-4"
            >
              Request custom painting
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
