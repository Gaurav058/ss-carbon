import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCTA } from "@/components/home/ContactCTA";
import { COMPANY } from "@/data/company";
import { PRODUCTS } from "@/data/products";
import { APPLICATIONS } from "@/data/applications";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const ABOUT_TITLE = "About Shri Shyam Corporation";
const ABOUT_DESCRIPTION =
  "Shri Shyam Corporation manufactures Recovered Carbon Black (rCB) in India under the SS Carbon brand from RIICO Industrial Area, Jaipur, Rajasthan.";

export const metadata: Metadata = buildPageMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/about",
  image: "/assets/industrial/manufacturing-facility.jpg",
  imageAlt: "Industrial Recovered Carbon Black manufacturing facility — Shri Shyam Corporation",
  keywords: [
    "Shri Shyam Corporation Jaipur",
    "RIICO Industrial Area Manufacturer",
    "Recovered Carbon Black Manufacturer India",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: `${ABOUT_TITLE} | SS Carbon`,
          description: ABOUT_DESCRIPTION,
          path: "/about",
          type: "AboutPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ],
        })}
      />
      <PageHero
        eyebrow="About Shri Shyam Corporation"
        title="Building Industrial Material Solutions Through Recovered Carbon Black."
        description="Shri Shyam Corporation manufactures Recovered Carbon Black (rCB) in India under the SS Carbon brand, serving industrial B2B buyers with Powder and Beads grades."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Introduction & Packaging Authenticity */}
      <section className="bg-[#F5F5F1] text-[#101316] py-20 lg:py-24 border-b border-[#DCDCD6]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Company Profile"
                title="Focused on Recovered Carbon Black Manufacturing in India."
                tone="light"
                accent="blue"
              />
              <p className="text-base md:text-[17px] leading-[1.7] text-[#3B4043]">
                {COMPANY.businessSummary} Operating from{" "}
                <strong className="font-semibold text-[#101316]">
                  {COMPANY.address.full}
                </strong>
                , the company markets its recovered carbon black products under
                the{" "}
                <strong className="font-semibold text-[#101316]">
                  {COMPANY.brandName}
                </strong>{" "}
                brand.
              </p>
              <p className="text-base leading-[1.7] text-[#4E5457]">
                Our commercial focus is supplying consistent Recovered Carbon
                Black raw materials to industrial buyers, technical purchasing
                teams, compounders, and distributors across India, backed by
                transparent communication and sample-based technical evaluation.
              </p>

              {/* Verified Facts Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-[#DCDCD6] bg-white p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B6E]">
                    Legal Entity
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-[#101316]">
                    {COMPANY.legalName}
                  </div>
                </div>
                <div className="rounded-xl border border-[#DCDCD6] bg-white p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B6E]">
                    Product Brand
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-[#101316]">
                    {COMPANY.brandName} ({COMPANY.tagline})
                  </div>
                </div>
                <div className="rounded-xl border border-[#DCDCD6] bg-white p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B6E]">
                    Quality System Reference
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-[#101316]">
                    ISO 9001:2015 Certified Company
                  </div>
                  <div className="mt-0.5 text-xs text-[#646B6E]">
                    As indicated on supplied product packaging
                  </div>
                </div>
                <div className="rounded-xl border border-[#DCDCD6] bg-white p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B6E]">
                    Direct Contact
                  </div>
                  <div className="mt-1.5 flex flex-col gap-1 font-display text-sm font-bold text-[#101316]">
                    {COMPANY.contact.phones.map((phone) => (
                      <a
                        key={phone.whatsappNumber}
                        href={phone.href}
                        className="hover:text-[#347CA6] transition-colors"
                      >
                        {phone.display}
                      </a>
                    ))}
                    <a
                      href={COMPANY.contact.emailHref}
                      className="text-xs font-semibold text-[#347CA6] hover:underline break-all pt-0.5"
                    >
                      {COMPANY.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Supplied Packaging & Facility Reference */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#DCDCD6] bg-white p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#347CA6] mb-3">
                  Supplied Product Packaging Reference
                </div>
                <div className="relative aspect-[3/4] max-h-[380px] w-full overflow-hidden rounded-lg bg-[#101316] border border-[#DCDCD6]">
                  <Image
                    src={COMPANY.packagingReference.image}
                    alt="Original SS Carbon 20 KG PI Powder industrial packaging artwork"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain p-3"
                  />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#646B6E]">
                  Reference packaging supplied by Shri Shyam Corporation showing{" "}
                  <strong className="text-[#101316]">SS Carbon</strong> branding,
                  Grade <strong className="text-[#101316]">PI</strong>, Net Weight{" "}
                  <strong className="text-[#101316]">20 KG</strong>, Form{" "}
                  <strong className="text-[#101316]">Powder</strong>, ISO 9001:2015
                  statement, and Made in India origin.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Product & Grade Overview */}
      <section className="bg-white text-[#101316] py-20 lg:py-24 border-b border-[#DCDCD6]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCDCD6]">
                <Image
                  src="/assets/industrial/manufacturing-facility.jpg"
                  alt="Industrial carbon recovery manufacturing environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Product & Grade Structure"
                title="Two Distinct Grades Across Powder and Beads Forms."
                tone="light"
                accent="blue"
              />
              <p className="text-base leading-[1.7] text-[#4E5457]">
                Shri Shyam Corporation supplies four individual SS Carbon
                variants so industrial procurement teams can specify both grade
                designation and physical form according to their process line.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRODUCTS.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="flex items-center justify-between rounded-lg border border-[#DCDCD6] bg-[#F5F5F1] px-4 py-3.5 hover:border-[#101316] transition-colors"
                  >
                    <div>
                      <div className="font-display text-sm font-bold text-[#101316]">
                        {product.name}
                      </div>
                      <div className="text-xs text-[#646B6E]">
                        Grade {product.grade} • {product.form}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#347CA6]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Industry Focus & Quality Mindset */}
      <section className="bg-[#ECECE7] text-[#101316] py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Industry Focus"
                title="Serving B2B Industrial Buyers."
                tone="light"
                accent="green"
              />
              <p className="text-base leading-[1.7] text-[#4E5457]">
                We engage directly with procurement managers, production
                managers, technical purchasing teams, and bulk distributors
                across five target industrial sectors:
              </p>
              <ul className="space-y-3">
                {APPLICATIONS.map((app) => (
                  <li key={app.slug} className="flex items-center gap-3 text-sm font-medium text-[#101316]">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#76A987]/20 text-[#4E7D5E]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <Link
                      href={`/applications#${app.slug}`}
                      className="hover:text-[#347CA6] transition-colors"
                    >
                      {app.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Quality-Oriented Approach"
                title="Transparent Technical Collaboration."
                tone="light"
                accent="blue"
              />
              <p className="text-base leading-[1.7] text-[#4E5457]">
                Rather than publishing generic or generalized specifications,
                Shri Shyam Corporation shares grade-specific technical data
                sheets and material testing parameters directly with prospective
                industrial buyers during sample evaluation and commercial
                discussions.
              </p>
              <div className="rounded-xl border border-[#DCDCD6] bg-white p-6 space-y-3">
                <div className="flex items-start gap-3 text-sm text-[#252A2D]">
                  <MapPin className="h-4 w-4 text-[#347CA6] shrink-0 mt-1" />
                  <span>{COMPANY.address.full}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#252A2D]">
                  <Phone className="h-4 w-4 text-[#347CA6] shrink-0 mt-1" />
                  <div className="flex flex-col gap-1">
                    {COMPANY.contact.phones.map((phone) => (
                      <a
                        key={phone.whatsappNumber}
                        href={phone.href}
                        className="font-semibold hover:text-[#347CA6]"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#252A2D]">
                  <Mail className="h-4 w-4 text-[#347CA6] shrink-0" />
                  <a
                    href={COMPANY.contact.emailHref}
                    className="font-semibold hover:text-[#347CA6] break-all"
                  >
                    {COMPANY.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/quality"
                  className="inline-flex items-center gap-2 rounded-full bg-[#101316] text-white px-6 h-11 text-sm font-medium hover:bg-[#252A2D] transition-colors"
                >
                  View Quality Parameters
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-[#101316]/30 text-[#101316] px-6 h-11 text-sm font-medium hover:border-[#101316] transition-colors"
                >
                  Browse All Grades
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
