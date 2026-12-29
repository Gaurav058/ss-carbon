import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS } from "@/data/products";

export function ProductPreview() {
  return (
    <section className="bg-[#ECECE7] text-[#101316] py-20 md:py-24 lg:py-28 border-b border-[#DCDCD6]">
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Our Grades"
            title="Explore Our Recovered Carbon Black Grades."
            description="Six individual product variants across PI, TR, and CO (Coated) grades in Powder and Beads forms, manufactured for industrial procurement and technical evaluation."
            tone="light"
            accent="blue"
            className="max-w-2xl"
          />

          <div className="shrink-0">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-[#101316] bg-transparent text-[#101316] px-6 h-11 text-sm font-semibold hover:bg-[#101316] hover:text-white transition-colors"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.06} className="flex">
              <ProductCard product={product} className="w-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
