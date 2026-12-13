import type { Metadata } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-en",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans-en",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-serif-ar",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans-ar",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saffron & Stone — Contemporary Levantine & Mediterranean Dining",
  description:
    "An intimate celebration of wood-fired Levantine craft, rare saffron harvests, and serene architectural hospitality in Jumeirah, Dubai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cormorant.variable} ${jakarta.variable} ${amiri.variable} ${ibmPlexArabic.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-ivory text-ink antialiased">{children}</body>
    </html>
  );
}
