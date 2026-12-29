import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  DEFAULT_OG_IMAGE,
  SITE_URL,
} from "@/lib/seo";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#101316",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SS Carbon | Recovered Carbon Black Manufacturer in India",
    template: "%s | SS Carbon — Shri Shyam Corporation",
  },
  description:
    "SS Carbon (Shri Shyam Corporation) manufactures recovered carbon black (rCB) in powder and bead forms for tyre, rubber, plastic, paint, ink and industrial applications.",
  keywords: [
    "Recovered Carbon Black",
    "rCB",
    "SS Carbon",
    "Shri Shyam Corporation",
    "Carbon Black Powder",
    "Carbon Black Beads",
    "SS Carbon PI Powder",
    "SS Carbon PI Beads",
    "SS Carbon TR Powder",
    "SS Carbon TR Beads",
    "SS Carbon CO Powder",
    "SS Carbon CO Beads",
    "SS Carbon CO (Coated)",
    "Tyre Manufacturing rCB",
    "Plastic Masterbatch Carbon Black",
    "Industrial Rubber Applications",
    "Recovered Carbon Black Manufacturer India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SS Carbon — Shri Shyam Corporation",
    title: "SS Carbon | Recovered Carbon Black Manufacturer in India",
    description:
      "SS Carbon (Shri Shyam Corporation) manufactures recovered carbon black in powder and bead forms for tyre, rubber, plastic, paint, ink and industrial applications.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 800,
        alt: "SS Carbon Recovered Carbon Black — Shri Shyam Corporation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Carbon | Recovered Carbon Black Manufacturer in India",
    description:
      "Recovered Carbon Black (rCB) in PI, TR & CO (Coated) grades, Powder & Beads forms. Manufactured in India by Shri Shyam Corporation.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F5F1] text-[#101316]">
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
