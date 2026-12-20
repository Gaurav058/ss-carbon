import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Recycle, RefreshCw, Shield } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCTA } from "@/components/home/ContactCTA";
import { COMPANY } from "@/data/company";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const SUSTAINABILITY_TITLE = "Sustainability & Material Recovery";
const SUSTAINABILITY_DESCRIPTION =
  "How Recovered Carbon Black (rCB) from Shri Shyam Corporation supports material recovery, circular resource utilization, and industrial reuse in India.";

export const metadata: Metadata = buildPageMetadata({
  title: SUSTAINABILITY_TITLE,
  description: SUSTAINABILITY_DESCRIPTION,
  path: "/sustainability",
  image: "/assets/industrial/sustainability-recovery.jpg",
  imageAlt: "Circular material recovery and sustainable industrial use of Recovered Carbon Black",
  keywords: [
    "Circular Material Economy",
    "Recovered Carbon Black Sustainability",
    "Material Recovery India",
    "Industrial Resource Efficiency",
  ],
});

const SUSTAINABILITY_PILLARS = [
  {
    icon: Recycle,
    title: "Material Recovery & Reuse",
    description:
      "Recovered Carbon Black recovers carbonaceous material from end-of-life streams so it can re-enter industrial supply chains as a functional raw material input.",
  },
  {
    icon: RefreshCw,
    title: "Circular Material Economy",
    description:
      "Supporting closed-loop thinking in industrial manufacturing by enabling raw material buyers to evaluate recovered alternatives alongside conventional feedstocks.",
  },
  {
    icon: Shield,
    title: "Industrial Resource Efficiency",
    description:
      "Supplying recovered carbon black in both Powder and Beads forms helps industrial buyers optimize material handling, dosing, and bulk transport across facilities.",
  },
  {
    icon: Leaf,
    title: "Responsible Manufacturing Practices",
    description:
      "Shri Shyam Corporation focuses on steady quality management and transparent B2B supply from its RIICO Industrial Area unit in Jaipur, Rajasthan.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: `${SUSTAINABILITY_TITLE} | SS Carbon`,
          description: SUSTAINABILITY_DESCRIPTION,
          path: "/sustainability",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Sustainability", path: "/sustainability" },
          ],
        })}
      />
      <PageHero
        eyebrow="Sustainability & Circularity"
        title="Giving Recovered Materials a New Industrial Purpose."
        description="Recovered Carbon Black connects industrial material recovery with active manufacturing supply chains—advancing circular resource utilization without unverified environmental claims."
        accent="green"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sustainability" },
        ]}
      />

      {/* What is Recovered Carbon Black */}
      <section className="bg-[#F5F5F1] text-[#101316] py-16 lg:py-24 border-b border-[#DCDCD6]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Understanding rCB"
                title="What Is Recovered Carbon Black?"
                tone="light"
                accent="green"
              />
              <p className="text-base md:text-[17px] leading-[1.7] text-[#3B4043]">
                Recovered Carbon Black (rCB) is a carbonaceous industrial
                material recovered and processed from post-consumer or
                industrial carbon-bearing streams. Rather than treating
                end-of-life rubber and carbon sources as waste, recovery
                processes convert them into structured Powder and Beads grades
                that can be evaluated for reuse across rubber, coatings, inks,
                and masterbatch industries.
              </p>
              <div className="rounded-xl border border-[#76A987]/40 bg-white p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4E7D5E] mb-1.5">
                  Packaging Brand Tagline
                </div>
                <div className="font-display text-lg font-bold text-[#101316]">
                  “{COMPANY.tagline}”
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#646B6E]">
                  Featured on SS Carbon’s supplied product packaging as a
                  directional brand commitment toward circular material reuse.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DCDCD6] bg-[#101316]">
                <Image
                  src="/assets/industrial/sustainability-recovery.jpg"
                  alt="Circular carbon material recovery editorial still life"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Four Circularity Pillars */}
      <section className="bg-white text-[#101316] py-16 lg:py-24 border-b border-[#DCDCD6]">
        <Container>
          <div className="max-w-3xl mb-12">
            <SectionHeading
              eyebrow="Circular Resource Utilization"
              title="Practical Steps Toward Resource Responsibility."
              tone="light"
              accent="green"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#DCDCD6] bg-[#F5F5F1] p-7 space-y-4"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#76A987]/40 bg-white text-[#4E7D5E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#101316]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4E5457]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#101316] text-white px-6 h-11 text-sm font-medium hover:bg-[#252A2D] transition-colors"
            >
              Explore SS Carbon Grades
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/quality"
              className="inline-flex items-center gap-2 rounded-full border border-[#101316]/30 text-[#101316] px-6 h-11 text-sm font-medium hover:border-[#101316] transition-colors"
            >
              Quality &amp; Material Testing
            </Link>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
