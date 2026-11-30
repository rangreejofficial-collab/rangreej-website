"use client";

import { useBag } from "@/components/bag-provider";
import { Bag } from "@/components/icons";
import type { CatalogProduct } from "@/lib/types";

export function AddToBagButton({ product }: { product: CatalogProduct }) {
  const { addItem } = useBag();

  return (
    <button type="button" onClick={() => addItem(product)} className="btn-primary w-full sm:w-auto">
      <Bag className="h-4 w-4" />
      Add to bag
    </button>
  );
}
