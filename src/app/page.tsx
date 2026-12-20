import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { ProductPreview } from "@/components/home/ProductPreview";
import { ApplicationsPreview } from "@/components/home/ApplicationsPreview";
import { WhySSCarbon } from "@/components/home/WhySSCarbon";
import { QualityPreview } from "@/components/home/QualityPreview";
import { SustainabilityPreview } from "@/components/home/SustainabilityPreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const HOME_TITLE = "SS Carbon | Recovered Carbon Black Manufacturer in India";
const HOME_DESCRIPTION =
  "SS Carbon (Shri Shyam Corporation) manufactures recovered carbon black in powder and bead forms for tyre, rubber, plastic, paint, ink and industrial applications.";

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  absoluteTitle: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: [
    "Recovered Carbon Black Manufacturer in India",
    "Industrial Rubber Carbon Black",
    "Tyre Manufacturing rCB",
    "Paints and Coatings Pigment",
    "Plastic Masterbatch Carbon Black",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: HOME_TITLE,
          description: HOME_DESCRIPTION,
          path: "/",
        })}
      />
      <Hero />
      <CompanyIntro />
      <ProductPreview />
      <ApplicationsPreview />
      <WhySSCarbon />
      <QualityPreview />
      <SustainabilityPreview />
      <ContactCTA />
    </>
  );
}
