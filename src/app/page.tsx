import { Hero } from "@/components/home/Hero";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { ProductPreview } from "@/components/home/ProductPreview";
import { ApplicationsPreview } from "@/components/home/ApplicationsPreview";
import { WhySSCarbon } from "@/components/home/WhySSCarbon";
import { QualityPreview } from "@/components/home/QualityPreview";
import { SustainabilityPreview } from "@/components/home/SustainabilityPreview";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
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
