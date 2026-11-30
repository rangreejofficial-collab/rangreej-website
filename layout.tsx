import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BagProvider } from "@/components/bag-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rangreej — Hand-painted Dupattas & Bespoke Fabric Painting",
    template: "%s · Rangreej",
  },
  description:
    "Rangreej creates traditional and modern hand-painted dupattas with customization available and delivery all over Pakistan.",
  keywords: [
    "hand-painted dupatta",
    "fabric painting studio",
    "bridal dupatta",
    "custom dupatta",
    "Rangreej",
  ],
  openGraph: {
    title: "Rangreej — Hand-painted Dupattas",
    description:
      "Hand-painted dupattas, custom fabric painting and delivery across Pakistan in 10 to 12 days.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-linen font-sans text-espresso antialiased">
        <BagProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </BagProvider>
      </body>
    </html>
  );
}
