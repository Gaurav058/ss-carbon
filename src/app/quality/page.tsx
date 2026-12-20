import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCTA } from "@/components/home/ContactCTA";
import { QUALITY_CATEGORIES, QUALITY_DISCLAIMER } from "@/data/quality";
import { COMPANY } from "@/data/company";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const QUALITY_TITLE = "Quality & Material Understanding";
const QUALITY_DESCRIPTION =
  "Explore Recovered Carbon Black evaluation parameters—composition, particle and bulk properties, and bead characteristics—and request SS Carbon grade data sheets.";

export const metadata: Metadata = buildPageMetadata({
  title: QUALITY_TITLE,
  description: QUALITY_DESCRIPTION,
  path: "/quality",
  image: "/assets/industrial/quality-lab.jpg",
  imageAlt: "SS Carbon laboratory quality testing for Recovered Carbon Black",
  keywords: [
    "Recovered Carbon Black Testing",
    "rCB Quality Parameters",
    "Carbon Black Ash Moisture pH Testing",
    "SS Carbon Grade Data Sheet",
  ],
});

export default function QualityPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: `${QUALITY_TITLE} | SS Carbon`,
          description: QUALITY_DESCRIPTION,
          path: "/quality",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Quality", path: "/quality" },
          ],
        })}
      />
      <PageHero
        eyebrow="Quality & Testing Scope"
        title="Quality and Material Understanding."
        description="A structured approach to evaluating Recovered Carbon Black across composition, particle properties, and bead characteristics—with grade data sheets available directly on request."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Quality" }]}
      />

      {/* Quality Approach */}
      <section className="bg-[#F5F5F1] text-[#101316] py-16 lg:py-24 border-b border-[#DCDCD6]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Quality Approach"
                title="Evaluation Grounded in Material Parameters."
                tone="light"
                accent="blue"
              />
              <p className="text-base md:text-[17px] leading-[1.7] text-[#3B4043]">
                Industrial buyers evaluating Recovered Carbon Black (rCB) rely
                on analytical testing parameters to assess compatibility with
                their compounding, coating, ink, or polymer systems. Shri Shyam
                Corporation aligns its technical discussions around the key
                testing categories relevant to rCB grades.
              </p>

              <div className="rounded-xl border border-[#DCDCD6] bg-white p-5 flex items-start gap-3.5">
                <ShieldCheck className="h-5 w-5 text-[#4E7D5E] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-[#101316]">
                    ISO 9001:2015 Certified Company (Packaging Reference)
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E5457]">
                    {COMPANY.certificationNote}. Specific batch documentation and
                    grade sheets are shared directly upon enquiry.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DCDCD6] bg-[#171A1C]">
                <Image
                  src="/assets/industrial/quality-lab.jpg"
                  alt="Materials quality testing laboratory equipment and carbon black sample dishes"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Grade Testing Ledger & Individual Category Cards */}
      <section className="bg-white text-[#101316] py-16 lg:py-24 border-b border-[#DCDCD6]">
        <Container>
          <div className="max-w-3xl mb-12">
            <SectionHeading
              eyebrow="Grade Testing"
              title="Three Core Testing Categories for Recovered Carbon Black."
              description="These parameters represent standard testing categories evaluated for rCB grades—not confirmed test results or fabricated laboratory claims."
              tone="light"
              accent="blue"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {QUALITY_CATEGORIES.map((category, index) => (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCDCD6] bg-[#F5F5F1] p-7"
              >
                <div className="space-y-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#347CA6]">
                    Category 0{index + 1}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#101316]">
                    {category.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3B4043]">
                    {category.summary}
                  </p>

                  <ul className="pt-2 space-y-2.5 border-t border-[#DCDCD6]">
                    {category.parameters.map((param) => (
                      <li
                        key={param}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#101316]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#4B9CCB] shrink-0" />
                        <span>{param}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 pt-4 border-t border-[#DCDCD6] text-xs leading-relaxed text-[#646B6E]">
                  {category.note}
                </p>
              </div>
            ))}
          </div>

          {/* Disclaimer & Technical Documentation Request */}
          <div className="mt-12 rounded-2xl border border-[#DCDCD6] bg-[#171A1C] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#4B9CCB]">
                <FileText className="h-4 w-4" />
                <span>Technical Documentation Enquiry</span>
              </div>
              <h3 className="font-display text-2xl font-bold">
                Request a Grade Data Sheet or Evaluation Sample
              </h3>
              <p className="text-sm leading-relaxed text-[#C7CCCD]">
                {QUALITY_DISCLAIMER}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/contact?topic=grade-data-sheet"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#101316] px-7 h-12 text-sm font-semibold hover:bg-[#ECECE7] transition-colors"
              >
                Request a Grade Data Sheet
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
