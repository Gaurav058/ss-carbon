import type { Metadata } from "next";
import { COMPANY } from "@/data/company";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sscarbon.co"
).replace(/\/+$/, "");

export const SITE_NAME = "SS Carbon";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const DEFAULT_OG_IMAGE = "/assets/industrial/hero-rcb-lab.jpeg";

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export interface PageSeoInput {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords = [],
  image = DEFAULT_OG_IMAGE,
  imageAlt = "SS Carbon Recovered Carbon Black — Shri Shyam Corporation",
}: PageSeoInput): Metadata {
  const url = canonicalUrl(path);
  const fullTitle = absoluteTitle ?? `${title} | SS Carbon — Shri Shyam Corporation`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords: [
      "Recovered Carbon Black",
      "rCB",
      "SS Carbon",
      "Shri Shyam Corporation",
      "Carbon Black Powder",
      "Carbon Black Beads",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "SS Carbon — Shri Shyam Corporation",
      url,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 800,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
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
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORGANIZATION_ID,
    name: COMPANY.legalName,
    alternateName: COMPANY.brandName,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/assets/branding/ss-carbon-logo.jpeg`,
    },
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description: COMPANY.businessSummary,
    telephone: COMPANY.contact.phones.map((phone) => phone.display),
    email: COMPANY.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.line1,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      addressCountry: "IN",
    },
    areaServed: "IN",
    brand: {
      "@type": "Brand",
      name: COMPANY.brandName,
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: COMPANY.legalName,
    description:
      "SS Carbon (Shri Shyam Corporation) manufactures Recovered Carbon Black (rCB) in powder and bead forms for tyre, rubber, plastic, paint, ink and industrial applications.",
    publisher: {
      "@id": ORGANIZATION_ID,
    },
    inLanguage: "en-IN",
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildWebPageSchema({
  name,
  description,
  path,
  type = "WebPage",
  breadcrumbs,
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage" | "ItemPage";
  breadcrumbs?: BreadcrumbItem[];
}) {
  const url = canonicalUrl(path);
  const webPage: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": ORGANIZATION_ID,
    },
  };

  if (breadcrumbs && breadcrumbs.length > 0) {
    webPage.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        item: canonicalUrl(item.path),
      })),
    };
  }

  return webPage;
}
