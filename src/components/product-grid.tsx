"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useBag } from "@/components/bag-provider";
import { formatPrice } from "@/lib/format";
import { CATEGORIES } from "@/lib/constants";
import type { CatalogProduct } from "@/lib/types";

const tintClass: Record<string, string> = {
  blush: "bg-blush",
  sand: "bg-sand",
  linen: "bg-linen",
  cream: "bg-cream",
};

type ProductGridProps = {
  products: CatalogProduct[];
  showFilters?: boolean;
  limit?: number;
};

export function ProductGrid({ products, showFilters = false, limit }: ProductGridProps) {
  const [active, setActive] = useState<string>("All");
  const { addItem } = useBag();

  const visible = useMemo(() => {
    const filtered =
      active === "All" ? products : products.filter((product) => product.category === active);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [active, products, limit]);

  return (
    <div>
      {showFilters ? (
        <div className="mb-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {CATEGORIES.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={isActive}
                className={`border-b pb-1 text-[0.66rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                  isActive
                    ? "border-plum text-plum"
                    : "border-transparent text-espresso/50 hover:text-plum"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => {
          const readyToShip = !product.edition.toLowerCase().includes("made");
          return (
            <article key={product.slug} className="group">
              <Link
                href={`/dupattas/${product.slug}`}
                className={`relative block overflow-hidden rounded-2xl ${
                  tintClass[product.tint] ?? "bg-blush"
                }`}
                aria-label={product.name}
              >
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={product.imageUrl}
                    alt={`${product.name} — hand-painted ${product.fabric.toLowerCase()} dupatta`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.35rem] leading-tight text-plum">
                    {product.name}
                  </h3>
                  <p className="shrink-0 text-sm text-espresso/80">{formatPrice(product.price)}</p>
                </div>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                  {product.fabric} · {product.category.replace(" Dupattas", "")}
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.14em] text-espresso/55">
                    <span
                      aria-hidden
                      className={`h-1.5 w-1.5 rounded-full ${readyToShip ? "bg-sage" : "bg-rose"}`}
                    />
                    {readyToShip ? "Ready to ship" : "Made to order"}
                  </span>
                  <button
                    type="button"
                    onClick={() => addItem(product)}
                    className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-espresso/60 underline decoration-brass/50 underline-offset-4 transition-colors hover:text-plum"
                  >
                    Add to bag
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center font-display text-2xl text-plum/50">
          Nothing here yet.
        </p>
      ) : null}
    </div>
  );
}
