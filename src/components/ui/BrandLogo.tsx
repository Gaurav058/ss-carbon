import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
  asLink?: boolean;
}

/**
 * Centralized SS Carbon brand mark & wordmark.
 * Uses the confirmed client-approved logo mark (/assets/branding/ss-carbon-logo.jpeg).
 */
export function BrandMark({
  className = "h-10 w-10",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "relative inline-block overflow-hidden rounded-md bg-black shrink-0",
        tone === "light"
          ? "border border-white/15"
          : "border border-[#101316]/20",
        className
      )}
    >
      <Image
        src="/assets/branding/ss-carbon-logo.jpeg"
        alt="SS Carbon official mark"
        fill
        sizes="48px"
        priority
        className="object-contain p-0.5"
      />
    </span>
  );
}

export function BrandLogo({
  variant = "light",
  showTagline = false,
  className,
  asLink = true,
}: BrandLogoProps) {
  const isLight = variant === "light";

  const content = (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <BrandMark
        tone={isLight ? "light" : "dark"}
        className="h-10 w-10 shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-extrabold tracking-[0.12em] uppercase",
            isLight ? "text-white" : "text-[#101316]"
          )}
        >
          SS CARBON
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 text-[9.5px] font-medium tracking-[0.18em] uppercase",
              isLight ? "text-[#A3A9AA]" : "text-[#646B6E]"
            )}
          >
            LESS CO2 MORE GREENARY
          </span>
        ) : (
          <span
            className={cn(
              "mt-1 text-[10px] font-medium tracking-[0.14em] uppercase",
              isLight ? "text-[#A3A9AA]" : "text-[#646B6E]"
            )}
          >
            Shri Shyam Corporation
          </span>
        )}
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link
      href="/"
      aria-label="SS Carbon — Shri Shyam Corporation Home"
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B9CCB] rounded-sm"
    >
      {content}
    </Link>
  );
}
