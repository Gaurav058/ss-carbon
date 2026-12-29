import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCTA } from "@/components/home/ContactCTA";
import { APPLICATIONS } from "@/data/applications";
import { cn } from "@/lib/utils";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const APPLICATIONS_TITLE = "Industrial Applications";
const APPLICATIONS_DESCRIPTION =
  "Target industrial B2B sectors for SS Carbon Recovered Carbon Black: Tyre Manufacturing, Conveyor Belts, Paints & Coatings, Printing Inks, and Plastic Masterbatch.";

export const metadata: Metadata = buildPageMetadata({
  title: APPLICATIONS_TITLE,
  description: APPLICATIONS_DESCRIPTION,
  path: "/applications",
  image: "/assets/applications/tyre-manufacturing.jpg",
  imageAlt: "Recovered Carbon Black industrial applications including tyre manufacturing and rubber compounding",
  keywords: [
    "Tyre Manufacturing Carbon Black",
    "Conveyor Belt Rubber Compounding",
    "Paints and Coatings Pigment",
    "Printing Inks Carbon Black",
    "Plastic Masterbatch Carbon Black",
  ],
});

export default function ApplicationsPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: `${APPLICATIONS_TITLE} | SS Carbon`,
          description: APPLICATIONS_DESCRIPTION,
          path: "/applications",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Applications", path: "/applications" },
          ],
        })}
      />
      <PageHero
        eyebrow="Industrial B2B Sectors"
        title="Materials for Diverse Industrial Applications."
        description="Shri Shyam Corporation serves procurement managers, compounders, and industrial manufacturers across five target application sectors—subject to grade-specific technical confirmation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Applications" },
        ]}
      />

      {/* Quick Anchor Navigation */}
      <section className="bg-[#ECECE7] border-b border-[#DCDCD6] py-5">
        <Container>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B6E] mr-2">
              Jump to Sector:
            </span>
            {APPLICATIONS.map((app) => (
              <a
                key={app.slug}
                href={`#${app.slug}`}
                className="inline-flex items-center rounded-full border border-[#DCDCD6] bg-white px-4 py-1.5 text-xs font-semibold text-[#101316] hover:border-[#101316] transition-colors"
              >
                {app.name}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Five Editorial Sector Sections */}
      <div className="divide-y divide-[#DCDCD6]">
        {APPLICATIONS.map((app, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              key={app.slug}
              id={app.slug}
              className={cn(
                "py-16 lg:py-24 scroll-mt-24",
                isEven
                  ? "bg-[#F5F5F1] text-[#101316]"
                  : "bg-white text-[#101316]"
              )}
            >
              <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Image Column */}
                  <div
                    className={cn(
                      "lg:col-span-5",
                      !isEven && "lg:order-2"
                    )}
                  >
                    <div className="relative aspect-[3/4] max-h-[480px] w-full overflow-hidden rounded-2xl border border-[#DCDCD6] bg-[#171A1C] shadow-md">
                      <Image
                        src={app.image}
                        alt={app.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4 rounded-sm bg-[#101316]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#4B9CCB]">
                        Sector 0{idx + 1}
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={cn(
                      "lg:col-span-7 space-y-6",
                      !isEven && "lg:order-1"
                    )}
                  >
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#347CA6] mb-2">
                        Target Application Sector
                      </div>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#101316]">
                        {app.name}
                      </h2>
                    </div>

                    <p className="text-base md:text-[17px] leading-[1.7] text-[#3B4043]">
                      {app.industryContext}
                    </p>

                    <div className="rounded-xl border border-[#DCDCD6] bg-[#ECECE7]/60 p-6 space-y-2.5">
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#101316]">
                        Relevance of Recovered Carbon Black (rCB)
                      </div>
                      <p className="text-sm leading-relaxed text-[#4E5457]">
                        {app.rcbRelevance}
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs text-[#646B6E]">
                      <Info className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-0.5" />
                      <span>{app.formNote}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={`/contact?industry=${encodeURIComponent(app.name)}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#101316] text-white px-6 h-11 text-sm font-medium hover:bg-[#252A2D] transition-colors"
                      >
                        Enquire for {app.shortName}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-2 rounded-full border border-[#101316]/30 text-[#101316] px-6 h-11 text-sm font-medium hover:border-[#101316] transition-colors"
                      >
                        Compare PI, TR &amp; CO Grades
                      </Link>
                    </div>
                  </div>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      <ContactCTA />
    </>
  );
}
