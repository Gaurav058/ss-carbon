import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { QUALITY_CATEGORIES } from "@/data/quality";

export function QualityPreview() {
  return (
    <section className="bg-[#F5F5F1] text-[#101316] py-20 md:py-24 lg:py-28 border-b border-[#DCDCD6]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Heading + Lab Visual */}
          <Reveal className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Quality & Testing"
              title="Quality Begins with Understanding the Material."
              description="Every industrial application evaluates recovered carbon black against specific analytical parameters. We share relevant testing categories transparently while providing grade data sheets directly on request."
              tone="light"
              accent="blue"
            />

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCDCD6] bg-[#171A1C]">
              <Image
                src="/assets/industrial/quality-lab.jpg"
                alt="Industrial materials quality-testing laboratory bench"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact?topic=technical-data"
                className="inline-flex items-center gap-2 rounded-full bg-[#101316] text-white px-6 h-11 text-sm font-medium hover:bg-[#252A2D] transition-colors"
              >
                Request Technical Information
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quality"
                className="inline-flex items-center gap-2 rounded-full border border-[#101316]/30 text-[#101316] px-6 h-11 text-sm font-medium hover:border-[#101316] transition-colors"
              >
                Quality Overview
              </Link>
            </div>
          </Reveal>

          {/* Right Grade Testing Ledger (faithful to Reference Testing Layout) */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-xl border border-[#DCDCD6] bg-white p-7 sm:p-10 shadow-sm">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#101316]/15">
                <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#101316]">
                  Grade testing parameters
                </h3>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#347CA6]">
                  rCB Evaluation Scope
                </span>
              </div>

              <div className="divide-y divide-[#DCDCD6]">
                {QUALITY_CATEGORIES.map((category) => (
                  <div
                    key={category.id}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-4 font-display text-base font-bold text-[#101316]">
                      {category.title}
                    </div>
                    <div className="sm:col-span-8 space-y-2">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#3B4043]">
                        {category.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {category.parameters.map((param) => (
                          <span
                            key={param}
                            className="inline-flex items-center rounded-sm bg-[#F5F5F1] border border-[#DCDCD6] px-2.5 py-0.5 text-xs text-[#4E5457]"
                          >
                            {param}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-5 border-t border-[#DCDCD6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs leading-relaxed text-[#646B6E] max-w-md">
                  These categories indicate standard parameters evaluated for
                  Recovered Carbon Black, not confirmed test results for SS
                  Carbon. Request the grade data sheet or a material sample for
                  verified values.
                </p>
                <Link
                  href="/contact?topic=grade-data-sheet"
                  className="shrink-0 inline-flex items-center gap-2 rounded-lg border border-[#101316]/30 px-4 py-2.5 text-xs font-semibold text-[#101316] hover:bg-[#101316] hover:text-white transition-colors"
                >
                  Request a sample or data
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
