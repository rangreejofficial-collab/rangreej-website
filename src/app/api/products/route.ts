import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  try {
    const all = await getProducts();
    const products =
      category && category !== "All"
        ? all.filter((product) => product.category === category)
        : all;
    return Response.json({ ok: true, count: products.length, products });
  } catch {
    return Response.json({ ok: false, error: "Unable to load collection." }, { status: 500 });
  }
}
