import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Info,
  Package,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import {
  getProductBySlug,
  getRelatedProducts,
  PRODUCTS,
} from "@/data/products";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return buildPageMetadata({
    title: `${product.name} | Recovered Carbon Black`,
    description: `${product.name} — Recovered Carbon Black (rCB) Grade ${product.grade} in ${product.form} form manufactured in India by Shri Shyam Corporation.`,
    path: `/products/${product.slug}`,
    image: product.image,
    imageAlt: product.imageAlt,
    keywords: [
      product.name,
      `Grade ${product.grade} Recovered Carbon Black`,
      `Recovered Carbon Black ${product.form}`,
      "Tyre Manufacturing",
      "Plastic Masterbatch",
    ],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "p1-powder") redirect("/products/pi-powder");
  if (slug === "p1-beads") redirect("/products/pi-beads");

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product.slug);
  const isPowder = product.form === "Powder";
  const isPI = product.grade === "PI";

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: product.name,
          description: product.summary,
          path: `/products/${product.slug}`,
          type: "ItemPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.slug}` },
          ],
        })}
      />
      {/* Product-Specific Hero */}
      <section className="relative bg-[#101316] text-white pt-32 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10">
        <div className="absolute inset-0 bg-carbon-grid opacity-30 pointer-events-none" />
        <Container className="relative z-10">
          <div className="mb-8">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A3A9AA] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Products
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-sm bg-[#4B9CCB]/15 border border-[#4B9CCB]/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#4B9CCB]">
                  Grade {product.grade}
                </span>
                <span
                  className={`inline-flex items-center rounded-sm px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] ${
                    isPowder
                      ? "bg-white text-[#101316]"
                      : "bg-[#252A2D] text-[#76A987] border border-[#76A987]/40"
                  }`}
                >
                  Form: {product.form}
                </span>
                <span className="inline-flex items-center rounded-sm border border-white/15 px-3 py-1 text-xs uppercase tracking-[0.14em] text-[#D4D8D9]">
                  Made in India
                </span>
              </div>

              <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,4vw,3.5rem)] text-white">
                {product.name}
              </h1>

              <p className="text-base sm:text-lg leading-[1.65] text-[#C7CCCD]">
                {product.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#product-enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#101316] px-7 h-12 text-sm font-semibold hover:bg-[#ECECE7] transition-colors"
                >
                  Request Technical Data Sheet
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/quality"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 text-white px-6 h-12 text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  View Testing Scope
                </Link>
              </div>
            </div>

            {/* Right Visual Treatment (Distinct for Powder vs Beads) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-[#171A1C] p-4 sm:p-5 shadow-2xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#ECECE7]">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3.5 left-3.5 rounded-sm bg-[#101316]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                    {COMPANY.brandName} • {product.grade} • {product.form}
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-2.5 text-xs text-[#A3A9AA]">
                  <Info className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-0.5" />
                  <span>{product.visualNotice}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Product Overview, Characteristics & Testing Parameters */}
      <section className="bg-[#F5F5F1] text-[#101316] py-16 lg:py-24 border-b border-[#DCDCD6]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Technical Columns */}
            <div className="lg:col-span-7 space-y-10">
              {/* Overview */}
              <div className="space-y-4">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#347CA6]">
                  Product Overview
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101316]">
                  {product.name} — Grade {product.grade} ({product.form})
                </h2>
                <p className="text-base leading-[1.75] text-[#3B4043]">
                  {product.overview}
                </p>
              </div>

              {/* General Characteristics */}
              <div className="rounded-xl border border-[#DCDCD6] bg-white p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-4 border-b border-[#ECECE7] pb-4">
                  <h3 className="font-display text-lg font-bold text-[#101316]">
                    General Material Characteristics
                  </h3>
                  <span className="text-xs font-semibold text-[#4E7D5E]">
                    Specs on Request
                  </span>
                </div>
                <ul className="space-y-3">
                  {product.characteristics.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#252A2D]"
                    >
                      <Check className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relevant Testing Parameters */}
              <div className="rounded-xl border border-[#DCDCD6] bg-white p-6 sm:p-8 space-y-5">
                <h3 className="font-display text-lg font-bold text-[#101316]">
                  Relevant Testing Parameters (Evaluation Scope)
                </h3>
                <p className="text-sm leading-relaxed text-[#4E5457]">
                  The parameters below indicate standard analytical evaluations
                  applicable to Recovered Carbon Black ({product.form} form),
                  not published test results:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.testingFocus.map((param) => (
                    <div
                      key={param}
                      className="rounded-lg border border-[#DCDCD6] bg-[#F5F5F1] px-4 py-3 text-sm font-medium text-[#101316]"
                    >
                      {param}
                    </div>
                  ))}
                </div>
              </div>

              {/* Possible Application Sectors */}
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-[#101316]">
                  Potential Industrial Application Sectors
                </h3>
                <p className="text-sm leading-relaxed text-[#4E5457]">
                  Subject to technical confirmation and sample evaluation with
                  Shri Shyam Corporation, industrial buyers across the following
                  sectors may enquire regarding {product.name}:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.potentialApplications.map((appName) => (
                    <Link
                      key={appName}
                      href="/applications"
                      className="inline-flex items-center rounded-full border border-[#DCDCD6] bg-white px-4 py-2 text-xs font-semibold text-[#101316] hover:border-[#101316] transition-colors"
                    >
                      {appName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Spec Status + Packaging Reference + Technical Request */}
            <div className="lg:col-span-5 space-y-6">
              {/* Technical Specifications Card */}
              <div className="rounded-xl border border-[#101316]/15 bg-[#171A1C] text-white p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B9CCB]">
                  <FileText className="h-4 w-4" />
                  <span>Technical Documentation</span>
                </div>
                <h3 className="font-display text-xl font-bold">
                  {product.specAvailability}
                </h3>
                <p className="text-sm leading-relaxed text-[#C7CCCD]">
                  Contact Shri Shyam Corporation to obtain the Grade{" "}
                  {product.grade} ({product.form}) data sheet, batch test
                  information, or trial sample dispatch details.
                </p>
                <div className="pt-2 border-t border-white/10 text-xs text-[#A3A9AA] space-y-1.5">
                  <div>
                    <strong className="text-white">Manufacturer:</strong>{" "}
                    {COMPANY.legalName}
                  </div>
                  <div>
                    <strong className="text-white">Origin:</strong> India
                  </div>
                  <div>
                    <strong className="text-white">Packaging Note:</strong>{" "}
                    {product.packagingNote}
                  </div>
                </div>
              </div>

              {/* Packaging Reference Card (specifically highlighted for P1 Powder & available as reference) */}
              <div className="rounded-xl border border-[#DCDCD6] bg-white p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#646B6E]">
                  <Package className="h-4 w-4 text-[#347CA6]" />
                  <span>
                    {isPI && isPowder
                      ? "Confirmed 20 KG Packaging Reference"
                      : "SS Carbon Brand Packaging Reference"}
                  </span>
                </div>
                <div className="relative aspect-[3/4] max-h-[260px] w-full overflow-hidden rounded-lg bg-[#101316]">
                  <Image
                    src={COMPANY.packagingReference.image}
                    alt="SS Carbon 20 KG PI Powder packaging reference"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-contain p-2.5"
                  />
                </div>
                <p className="text-xs leading-relaxed text-[#646B6E]">
                  {isPI && isPowder
                    ? "Supplied packaging artwork confirms SS Carbon Grade PI, Powder form, 20 KG Net Weight, ISO 9001:2015 certification note, and Made in India."
                    : "Packaging visual shown is the supplied SS Carbon Grade PI (20 KG Powder) reference bag. Packaging configuration for this grade/form is confirmed on order enquiry."}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Embedded Product Enquiry Form */}
      <section
        id="product-enquiry"
        className="bg-white text-[#101316] py-16 lg:py-24 border-b border-[#DCDCD6]"
      >
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#347CA6] mb-2">
                Technical Document &amp; Sample Request
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101316]">
                Enquire About {product.name}
              </h2>
              <p className="mt-2 text-sm text-[#4E5457]">
                Submit your requirement below to prepare a direct technical
                enquiry or connect via WhatsApp with Shri Shyam Corporation.
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCDCD6] bg-[#F5F5F1] p-6 sm:p-10">
              <EnquiryForm
                defaultProduct={product.name}
                defaultFormType={product.form}
                defaultTopic="grade-data-sheet"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Related Products */}
      <section className="bg-[#ECECE7] text-[#101316] py-16 lg:py-24">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#347CA6] mb-2">
                Other SS Carbon Variants
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101316]">
                Explore Related Grades &amp; Forms
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#101316] hover:text-[#347CA6] transition-colors"
            >
              View Full Catalogue →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
