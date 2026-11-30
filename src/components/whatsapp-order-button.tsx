import type { CatalogProduct } from "@/lib/types";
import { SITE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

export function WhatsAppOrderButton({ product, className = "" }: { product?: CatalogProduct; className?: string }) {
  const lines = product
    ? [`Assalam-o-Alaikum Rangreej! I would like to order:`, `Product: ${product.name}`, `Price: ${formatPrice(product.price)}`, `Fabric: ${product.fabric}`, `Please confirm availability and delivery.`]
    : [`Assalam-o-Alaikum Rangreej! I would like to place an order from my shopping bag.`, `Please guide me with the order details.`];
  const href = `${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  return <a href={href} target="_blank" rel="noreferrer" className={`btn-ghost ${className}`}>Order on WhatsApp</a>;
}
