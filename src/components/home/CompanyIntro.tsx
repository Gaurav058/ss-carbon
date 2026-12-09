import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY } from "@/data/company";

export function CompanyIntro() {
  return (
    <section
      id="company-intro"
      className="bg-[#F5F5F1] text-[#101316] py-20 md:py-24 lg:py-28 border-b border-[#DCDCD6]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <Reveal className="lg:col-span-6 space-y-8">
            <SectionHeading
              eyebrow="Shri Shyam Corporation"
              title="Supporting India's Industrial Material Needs."
              tone="light"
              accent="blue"
            />

            <p className="text-base md:text-[17px] leading-[1.7] text-[#3B4043] max-w-xl">
              Shri Shyam Corporation manufactures Recovered Carbon Black (rCB) in
              India under the <strong className="font-semibold text-[#101316]">SS Carbon</strong>{" "}
              brand, supplying material in multiple grades and forms for
              industrial B2B applications.
            </p>

            {/* Verified Fact Ledger */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DCDCD6] border border-[#DCDCD6]">
              <div className="bg-white p-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#646B6E]">
                  Operating Experience
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#101316]">
                  Manufacturing rCB for the last several years in India
                </div>
              </div>
              <div className="bg-white p-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#646B6E]">
                  Confirmed Packaging
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#101316]">
                  20 KG Industrial Bag (Grade PI Powder Reference)
                </div>
              </div>
              <div className="bg-white p-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#646B6E]">
                  Facility Location
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#101316]">
                  RIICO Industrial Area, Jaipur, Rajasthan
                </div>
              </div>
              <div className="bg-white p-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#646B6E]">
                  Quality Management
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#101316]">
                  ISO 9001:2015 Certified Company (per packaging)
                </div>
              </div>
            </div>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#101316] text-white px-6 h-11 text-sm font-medium hover:bg-[#252A2D] transition-colors"
              >
                Discover Our Company
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Right Industrial Visual Column */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-[#DCDCD6] bg-[#171A1C] shadow-lg">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/assets/industrial/manufacturing-facility.jpg"
                  alt="Industrial material recovery manufacturing facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101316]/80 via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-7 bg-[#171A1C] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A9AA]">
                      Manufacturing Unit
                    </div>
                    <div className="text-sm text-white mt-0.5">
                      {COMPANY.address.full}
                    </div>
                  </div>
                </div>
                <span className="shrink-0 inline-flex items-center rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#D4D8D9]">
                  Made in India
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
