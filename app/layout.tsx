import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SITE_CONFIG } from "@/data/site-config";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.brand.siteUrl),
  title: {
    default: "AG Infinity Event Management | Event Planners in Salem, Tamil Nadu",
    template: "%s | AG Infinity Event Management",
  },
  description:
    "AG Infinity Event Management in Kannankurichi, Salem offers thoughtful event planning, corporate event management, technical production, and curated celebrations.",
  keywords: [
    "Event Management in Salem",
    "Event Planners in Salem",
    "Corporate Event Management Salem",
    "Event Organizers in Salem",
    "AG Infinity Event Management",
    "Kannankurichi Salem Events",
  ],
  openGraph: {
    title: "AG Infinity Event Management | Every Event. An Experience Beyond Expectations.",
    description:
      "Thoughtfully planned. Professionally managed. Beautifully executed. Corporate and private event management partner in Kannankurichi, Salem.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.brand.fullName,
    images: [
      {
        url: "/images/hero-gala.jpg",
        width: 1408,
        height: 768,
        alt: SITE_CONFIG.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AG Infinity Event Management | Kannankurichi, Salem",
    description:
      "Thoughtfully planned. Professionally managed. Beautifully executed.",
    images: ["/images/hero-gala.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-obsidian text-ivory font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
