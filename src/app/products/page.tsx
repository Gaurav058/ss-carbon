import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";
import { ContactCTA } from "@/components/home/ContactCTA";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const PRODUCTS_TITLE = "Products — Recovered Carbon Black Grades (PI, TR & CO)";
const PRODUCTS_DESCRIPTION =
  "Explore all six SS Carbon Recovered Carbon Black variants from Shri Shyam Corporation: PI Powder, PI Beads, TR Powder, TR Beads, CO Powder, and CO Beads.";

export const metadata: Metadata = buildPageMetadata({
  title: PRODUCTS_TITLE,
  description: PRODUCTS_DESCRIPTION,
  path: "/products",
  image: "/assets/products/pi-powder.jpg",
  imageAlt: "SS Carbon Recovered Carbon Black Powder and Beads Grades",
  keywords: [
    "SS Carbon PI Powder",
    "SS Carbon PI Beads",
    "SS Carbon TR Powder",
    "SS Carbon TR Beads",
    "SS Carbon CO Powder",
    "SS Carbon CO Beads",
    "SS Carbon CO (Coated)",
    "Recovered Carbon Black Grades",
  ],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: `${PRODUCTS_TITLE} | SS Carbon`,
          description: PRODUCTS_DESCRIPTION,
          path: "/products",
          type: "CollectionPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ],
        })}
      />
      <PageHero
        eyebrow="SS Carbon Product Catalogue"
        title="Recovered Carbon Black. Multiple Grades. Multiple Forms."
        description="Explore all six confirmed SS Carbon grades across PI, TR, and CO (Coated) in Powder and Beads forms. Technical data sheets and sample quantities are available directly on request."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="bg-[#F5F5F1] text-[#101316] py-16 lg:py-24">
        <Container>
          <ProductCatalogueClient />
        </Container>
      </section>

      <ContactCTA
        title="Need a Grade Data Sheet or Material Sample?"
        description="Specify your required grade (PI, TR, or CO (Coated)) and form (Powder or Beads) to discuss technical parameters and dispatch."
      />
    </>
  );
}
