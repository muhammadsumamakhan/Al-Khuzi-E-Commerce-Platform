import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";

export const viewport: Viewport = {
  themeColor: "#9C7A45",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "AL-KHUZI | Premium Islamic Lifestyle & Essentials",
    template: "%s | AL-KHUZI",
  },
  description:
    "Elevate Your Everyday Sunnah. Discover handcrafted Islamic Topis, artisanal 33 & 99-bead Tasbihs, and pure 100% alcohol-free luxury Attar oils.",
  keywords: [
    "AL-KHUZI",
    "Islamic Topi",
    "Kufi Cap",
    "Tasbih",
    "Prayer Beads",
    "Attar",
    "Alcohol-free Perfume",
    "Oudh",
    "Islamic Luxury",
    "Sunnah Lifestyle",
    "Pakistan Islamic Store",
  ],
  authors: [{ name: "AL-KHUZI", url: "https://al-khuzi.com" }],
  creator: "AL-KHUZI",
  metadataBase: new URL("https://al-khuzi.com"),
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://al-khuzi.com",
    siteName: "AL-KHUZI",
    title: "AL-KHUZI | Elevate Your Everyday Sunnah",
    description:
      "Crafted for devotion and elegance. Explore hand-stitched Topis, authentic Tasbihs, and pure non-alcoholic Attars.",
    images: [
      {
        url: "/images/hero-banner.jpg",
        width: 1024,
        height: 426,
        alt: "AL-KHUZI Premium Islamic Essentials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AL-KHUZI | Premium Islamic Lifestyle & Essentials",
    description:
      "Elevate Your Everyday Sunnah. Handcrafted Topi, artisanal Tasbih, and pure Attar oils.",
  },
  icons: {
    icon: "/images/al-khuzi-logo-gold.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/al-khuzi-logo-gold.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
