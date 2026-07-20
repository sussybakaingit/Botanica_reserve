import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Botanica Reserve | Botanical Skincare & Fragrance",
  description: "Minimalist luxury skincare and fragrance studio. Botanical formulations crafted with intention, from soil to skin.",
  keywords: ["luxury skincare", "botanical fragrance", "natural beauty", "minimalist", "organic"],
  openGraph: {
    title: "Botanica Reserve",
    description: "Botanical formulations crafted with intention",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-warm-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
