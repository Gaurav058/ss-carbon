import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  accent?: "blue" | "green";
  breadcrumbs?: Breadcrumb[];
}

export function PageHero({
  eyebrow,
  title,
  description,
  accent = "blue",
  breadcrumbs,
}: PageHeroProps) {
  const accentBar = accent === "green" ? "bg-[#76A987]" : "bg-[#4B9CCB]";
  const accentText = accent === "green" ? "text-[#76A987]" : "text-[#4B9CCB]";

  return (
    <section className="relative bg-[#101316] text-white pt-32 pb-16 lg:pt-36 lg:pb-20 border-b border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-carbon-grid opacity-30 pointer-events-none" />
      <div
        className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-[#4B9CCB]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#A3A9AA]">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-white/30" />}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white font-medium">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className={`h-[2px] w-7 ${accentBar}`} aria-hidden="true" />
            <span
              className={`text-xs font-semibold uppercase tracking-[0.18em] ${accentText}`}
            >
              {eyebrow}
            </span>
          </div>

          <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,4vw,3.5rem)] text-white">
            {title}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-[1.65] text-[#C7CCCD] max-w-2xl">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
