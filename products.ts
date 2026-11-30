import { db } from "@/db";
import { products } from "@/db/schema";
import type { NewProduct } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import type { CatalogProduct } from "@/lib/types";

export type { CatalogProduct } from "@/lib/types";

export const SEED_PRODUCTS: NewProduct[] = [
  {
    slug: "gulab-e-sehr",
    name: "Gulab-e-Sehr",
    category: "Floral Dupattas",
    fabric: "Chiffon",
    motif: "Dusty rose gulab blooms along a hand-painted border",
    description:
      "Painted at first light, when the studio is still cool. A garden of dusty rose blooms gathered along the pallu, each petal brushed by hand on whisper-light chiffon so the flowers float as you move.",
    price: 16500,
    imageUrl: "/images/dupatta-floral.jpg",
    tint: "blush",
    edition: "One of one",
    details: [
      "Hand-painted with colour-fast fabric pigments",
      "2.5 metres, finished with a fine rolled edge",
      "Signed with the Rangreej brass seal",
      "Pairs beautifully with ivory, plum and sage",
    ],
    featured: true,
  },
  {
    slug: "meher-bridal",
    name: "Meher Bridal",
    category: "Bridal & Festive",
    fabric: "Pure Silk",
    motif: "Aubergine silk with antique gold bridal florals",
    description:
      "A quiet, regal heirloom for the bride who prefers depth over dazzle. Deep plum silk is layered with antique gold linework and muted rose florals, painted slowly across four sittings.",
    price: 38000,
    imageUrl: "/images/dupatta-bridal.jpg",
    tint: "sand",
    edition: "Made to order · 12–15 days",
    details: [
      "Pure silk with hand-painted gold linework",
      "Custom monogram at no extra cost",
      "Around 180 hours of brushwork",
      "Arrives in a muslin keepsake envelope",
    ],
    featured: true,
  },
  {
    slug: "bageecha",
    name: "Bageecha",
    category: "Botanical",
    fabric: "Organza",
    motif: "Sage vines and wildflowers scattered by hand",
    description:
      "A field gathered in organza. Sage vines wander the length with tiny wildflowers brushed between them, deliberately irregular the way a real garden grows.",
    price: 18500,
    imageUrl: "/images/dupatta-botanical.jpg",
    tint: "linen",
    edition: "One of one",
    details: [
      "Translucent organza with a soft structured fall",
      "Botanical study painted from the studio garden",
      "Cool hand wash, dry in shade",
      "Signed with the Rangreej brass seal",
    ],
    featured: true,
  },
  {
    slug: "niji-crest",
    name: "Niji Crest",
    category: "Custom Commissions",
    fabric: "Lawn Cotton",
    motif: "A bespoke floral crest painted for your own story",
    description:
      "Our most personal commission. You bring a memory — a grandmother's garden, a wedding date, initials — and we translate it into a floral crest in plum, rose and antique gold.",
    price: 26000,
    imageUrl: "/images/dupatta-custom.jpg",
    tint: "blush",
    edition: "Bespoke · 3–4 weeks",
    details: [
      "Includes two hand-painted swatch rounds",
      "Fabric and palette chosen with the artist",
      "Sketch approval before painting begins",
      "Only three commissions accepted each month",
    ],
    featured: true,
  },
  {
    slug: "champa-noor",
    name: "Champa Noor",
    category: "Floral Dupattas",
    fabric: "Pure Silk",
    motif: "Mauve peonies with fine antique gold linework",
    description:
      "Champagne silk catching late afternoon light, painted with mauve peonies and a thread of gold linework along every petal edge.",
    price: 29500,
    imageUrl: "/images/dupatta-silk.jpg",
    tint: "sand",
    edition: "One of one",
    details: [
      "Champagne pure silk with a soft sheen",
      "Gold linework with a 00 detail brush",
      "Dry clean only, steam from the reverse",
      "Arrives with a hand-numbered care card",
    ],
    featured: true,
  },
  {
    slug: "sehra-sand",
    name: "Sehra Sand",
    category: "Botanical",
    fabric: "Lawn Cotton",
    motif: "Sparse wildflowers along the pallu",
    description:
      "For everyday heirloom wear. Warm sand lawn carries a handful of wildflower sprigs in plum, dusty rose and sage — quiet enough for a workday, painterly enough for a celebration.",
    price: 9500,
    imageUrl: "/images/dupatta-lawn.jpg",
    tint: "sand",
    edition: "Small batch of 3",
    details: [
      "Breathable lawn cotton, painted then heat-set",
      "Lightweight 2.4 metre length",
      "Gentle hand wash in cold water, separately",
      "Softens with wear",
    ],
    featured: false,
  },
  {
    slug: "anaar-bagh",
    name: "Anaar Bagh",
    category: "Bridal & Festive",
    fabric: "Chiffon",
    motif: "Pomegranate florals in plum and rose",
    description:
      "A study in concentration — dense pomegranate blossoms clustered at the centre, thinning into scattered buds at the ends.",
    price: 22000,
    imageUrl: "/images/detail.jpg",
    tint: "blush",
    edition: "One of one",
    details: [
      "Sheer chiffon with colour-fast pigments",
      "Motif density mapped to the drape",
      "Store folded in the sleeve provided",
      "Signed with the Rangreej brass seal",
    ],
    featured: true,
  },
  {
    slug: "raat-ki-raani",
    name: "Raat ki Raani",
    category: "Floral Dupattas",
    fabric: "Organza",
    motif: "Moonlit jasmine in ivory and antique gold",
    description:
      "Painted only in the evening, when jasmine opens. Ivory organza scattered with small five-petal blooms and the faintest gold centres — barely there from a distance, luminous up close.",
    price: 19500,
    imageUrl: "/images/dupatta-botanical.jpg",
    tint: "linen",
    edition: "One of one",
    details: [
      "Ivory organza with a hand-rolled edge",
      "Gold pigment centres catch the light",
      "Cool hand wash, dry in shade",
      "Signed with the Rangreej brass seal",
    ],
    featured: false,
  },
];

function toCatalog(row: typeof products.$inferSelect, index: number): CatalogProduct {
  return {
    id: row.id ?? index,
    slug: row.slug,
    name: row.name,
    category: row.category,
    fabric: row.fabric,
    motif: row.motif,
    description: row.description,
    price: row.price,
    imageUrl: row.imageUrl,
    tint: row.tint,
    edition: row.edition,
    details: Array.isArray(row.details) ? row.details : [],
    featured: row.featured,
  };
}

function fallbackCatalog(): CatalogProduct[] {
  return SEED_PRODUCTS.map((product, index) => ({
    id: index + 1,
    slug: product.slug,
    name: product.name,
    category: product.category,
    fabric: product.fabric,
    motif: product.motif,
    description: product.description,
    price: product.price,
    imageUrl: product.imageUrl,
    tint: product.tint ?? "blush",
    edition: product.edition ?? "One of one",
    details: product.details ?? [],
    featured: product.featured ?? false,
  }));
}

let seedPromise: Promise<void> | null = null;

async function ensureSeed(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      const existing = await db.select({ id: products.id }).from(products).limit(1);
      if (existing.length === 0) {
        await db.insert(products).values(SEED_PRODUCTS).onConflictDoNothing();
      }
    })().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}

export async function getProducts(): Promise<CatalogProduct[]> {
  try {
    await ensureSeed();
    const rows = await db.select().from(products).orderBy(asc(products.id));
    if (rows.length === 0) return fallbackCatalog();
    return rows.map(toCatalog);
  } catch {
    return fallbackCatalog();
  }
}

export async function getFeaturedProducts(limit = 6): Promise<CatalogProduct[]> {
  const all = await getProducts();
  const featured = all.filter((product) => product.featured);
  return (featured.length > 0 ? featured : all).slice(0, limit);
}

export async function getProductBySlug(slug: string): Promise<CatalogProduct | null> {
  try {
    await ensureSeed();
    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    if (rows.length > 0) return toCatalog(rows[0], 0);
  } catch {
    // fall through to static catalog
  }
  return fallbackCatalog().find((product) => product.slug === slug) ?? null;
}
