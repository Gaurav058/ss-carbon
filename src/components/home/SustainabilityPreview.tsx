import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY } from "@/data/company";

export function SustainabilityPreview() {
  return (
    <section className="bg-[#171A1C] text-white py-20 md:py-24 lg:py-28 border-b border-white/10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#101316]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/assets/industrial/sustainability-recovery.jpg"
                  alt="Recovered carbon material juxtaposed with natural foliage representing circular resource utilization"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101316]/80 via-transparent to-transparent" />
              </div>
              <div className="px-6 py-4 bg-[#101316] border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#76A987]">
                  <Leaf className="h-4 w-4" />
                  <span>{COMPANY.tagline}</span>
                </div>
                <span className="text-[11px] text-[#A3A9AA]">
                  Supplied Brand Tagline
                </span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Text */}
          <Reveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <SectionHeading
              eyebrow="Circular Material Recovery"
              title="Giving Recovered Materials a New Industrial Purpose."
              tone="dark"
              accent="green"
            />

            <p className="text-base md:text-[17px] leading-[1.7] text-[#C7CCCD]">
              Recovered Carbon Black (rCB) brings end-of-life carbon resources
              back into active industrial supply chains. By recovering and
              processing carbon black into structured Powder and Beads grades,
              Shri Shyam Corporation supports circular resource utilization and
              responsible material reuse across manufacturing sectors.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border-l-2 border-[#76A987] pl-4">
                <div className="text-sm font-semibold text-white">
                  Material Recovery
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A3A9AA]">
                  Converting recovered carbonaceous streams into usable industrial
                  raw material inputs.
                </p>
              </div>
              <div className="border-l-2 border-[#76A987] pl-4">
                <div className="text-sm font-semibold text-white">
                  Circular Industrial Reuse
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A3A9AA]">
                  Designed for evaluation by B2B compounders, coaters, and
                  masterbatch producers.
                </p>
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/sustainability"
                className="inline-flex items-center gap-2 rounded-full border border-[#76A987]/50 text-white px-6 h-11 text-sm font-medium hover:bg-[#76A987] hover:text-[#101316] transition-colors"
              >
                Explore Our Sustainability Approach
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
