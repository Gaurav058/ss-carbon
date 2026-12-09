import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMPANY } from "@/data/company";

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

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://sscarbon.vercel.app"
  ),
  title: {
    default: "SS Carbon | Recovered Carbon Black Manufacturer — Shri Shyam Corporation",
    template: "%s | SS Carbon — Shri Shyam Corporation",
  },
  description:
    "Shri Shyam Corporation manufactures Recovered Carbon Black (rCB) under the SS Carbon brand in Jaipur, India. Available in P1 and TR grades across Powder and Beads forms.",
  keywords: [
    "Recovered Carbon Black",
    "rCB",
    "SS Carbon",
    "Shri Shyam Corporation",
    "SS Carbon P1 Powder",
    "SS Carbon P1 Beads",
    "SS Carbon TR Powder",
    "SS Carbon TR Beads",
    "Recovered Carbon Black India",
    "Jaipur rCB Manufacturer",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SS Carbon — Shri Shyam Corporation",
    title: "SS Carbon | Recovered Carbon Black — Shri Shyam Corporation",
    description:
      "Manufacturing Recovered Carbon Black (rCB) in India across P1 and TR grades in Powder and Beads forms for industrial B2B applications.",
    images: [
      {
        url: "/assets/industrial/hero-rcb-lab.jpeg",
        width: 1200,
        height: 800,
        alt: "SS Carbon Recovered Carbon Black — Shri Shyam Corporation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Carbon | Recovered Carbon Black — Shri Shyam Corporation",
    description:
      "Recovered Carbon Black (rCB) in P1 & TR grades, Powder & Beads forms. Manufactured in India by Shri Shyam Corporation.",
    images: ["/assets/industrial/hero-rcb-lab.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.legalName,
  brand: {
    "@type": "Brand",
    name: COMPANY.brandName,
  },
  description: COMPANY.businessSummary,
  telephone: COMPANY.contact.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.line1,
    addressLocality: COMPANY.address.city,
    addressRegion: COMPANY.address.state,
    addressCountry: "IN",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
