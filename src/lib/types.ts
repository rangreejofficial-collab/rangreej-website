export type CatalogProduct = {
  id: number;
  slug: string;
  name: string;
  category: string;
  fabric: string;
  motif: string;
  description: string;
  price: number;
  imageUrl: string;
  tint: string;
  edition: string;
  details: string[];
  featured: boolean;
};

export type BagItem = {
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  fabric: string;
  quantity: number;
};
