export const CATEGORIES = [
  "All",
  "Floral Dupattas",
  "Bridal & Festive",
  "Botanical",
  "Custom Commissions",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const FABRICS = [
  "Chiffon",
  "Organza",
  "Pure Silk",
  "Lawn Cotton",
  "Georgette",
  "Surprise me",
] as const;

export const BASE_COLORS = [
  "Ivory / Alabaster",
  "Warm Cream",
  "Soft Blush",
  "Warm Sand",
  "Deep Plum",
  "Sage Leaf Green",
] as const;

export const THEMES = [
  "Roses & Gulab",
  "Wild Botanicals",
  "Bridal Florals",
  "Monsoon Vines",
  "Crescent & Stars",
  "Family Motif / Crest",
  "Let the artist dream",
] as const;

export const OCCASIONS = [
  "Bridal / Nikkah",
  "Eid & Festive",
  "Mehendi / Sangeet",
  "Everyday heirloom",
  "A gift",
  "Editorial / Styling",
] as const;

export const SITE = {
  name: "Rangreej",
  tagline: "Rang Boly Andaz Mehky",
  email: "Rangreejofficial@gmail.com",
  phone: "+92 317 7587487",
  addressLine1: "Hand-painted dupattas & custom fabric art",
  addressLine2: "Delivery all over Pakistan · 10–12 days",
  hours: "Customization available · Orders via WhatsApp",
  instagram: "https://instagram.com/rangreejofficial",
  tiktok: "https://www.tiktok.com/@rangreejofficial",
  whatsapp: "https://wa.me/923177587487",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/dupattas", label: "Dupattas" },
  { href: "/custom", label: "Custom Orders" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
