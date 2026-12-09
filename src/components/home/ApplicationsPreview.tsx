import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { APPLICATIONS } from "@/data/applications";

export function ApplicationsPreview() {
  return (
    <section className="bg-[#101316] text-white py-20 md:py-24 lg:py-28 border-b border-white/10">
      <Container>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Target Industries"
            title="Materials for Diverse Industrial Applications."
            description="SS Carbon supplies Recovered Carbon Black for industrial B2B evaluation across five key sectors, subject to grade-specific technical confirmation."
            tone="dark"
            accent="blue"
            className="max-w-2xl"
          />

          <div className="shrink-0">
            <Link
              href="/applications"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 text-white px-6 h-11 text-sm font-medium hover:bg-white hover:text-[#101316] transition-colors"
            >
              Explore Applications
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* Five vertical editorial panels inspired by industrial showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {APPLICATIONS.map((app, idx) => (
            <Reveal key={app.slug} delay={idx * 0.05}>
              <Link
                href={`/applications#${app.slug}`}
                className="group relative flex flex-col justify-end overflow-hidden rounded-xl border border-white/10 bg-[#171A1C] aspect-[4/3] sm:aspect-[3/4] p-5 transition-all duration-300 hover:border-[#4B9CCB]/60"
              >
                <Image
                  src={app.image}
                  alt={app.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-90"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101316] via-[#101316]/65 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4B9CCB] mb-1.5">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {app.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#C7CCCD] line-clamp-3">
                    {app.shortDescription}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#4B9CCB] transition-colors">
                    <span>Learn More</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
