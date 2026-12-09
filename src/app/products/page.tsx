import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Products — Recovered Carbon Black Grades",
  description:
    "Explore all four SS Carbon Recovered Carbon Black variants from Shri Shyam Corporation: P1 Powder, P1 Beads, TR Powder, and TR Beads.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="SS Carbon Product Catalogue"
        title="Recovered Carbon Black. Multiple Grades. Multiple Forms."
        description="Explore all four confirmed SS Carbon grades across Powder and Beads forms. Technical data sheets and sample quantities are available directly on request."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="bg-[#F5F5F1] text-[#101316] py-16 lg:py-24">
        <Container>
          <ProductCatalogueClient />
        </Container>
      </section>

      <ContactCTA
        title="Need a Grade Data Sheet or Material Sample?"
        description="Specify your required grade (P1 or TR) and form (Powder or Beads) to discuss technical parameters and dispatch."
      />
    </>
  );
}
