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
 * Vector mark faithfully reproduces the geometric carbon 'C' & interlocking S-frame
 * from the supplied packaging and proposed company logo concept.
 */
export function BrandMark({
  className = "h-9 w-9",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const fill = tone === "light" ? "#FFFFFF" : "#101316";
  const centerBg = tone === "light" ? "#101316" : "#FFFFFF";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Four industrial corner brackets */}
      <path d="M10 10H33V19H19V33H10V10Z" fill={fill} />
      <path d="M90 10H67V19H81V33H90V10Z" fill={fill} />
      <path d="M10 90H33V81H19V67H10V90Z" fill={fill} />
      <path d="M90 90H67V81H81V67H90V90Z" fill={fill} />

      {/* Interlocking S-curved ribbons */}
      <path
        d="M54 10C40 10 33 23 19 25V36C31 36 42 29 54 19V10Z"
        fill={fill}
      />
      <path
        d="M90 54C90 40 77 33 75 19H64C64 31 71 42 81 54H90Z"
        fill={fill}
      />
      <path
        d="M46 90C60 90 67 77 81 75V64C69 64 58 71 46 81V90Z"
        fill={fill}
      />
      <path
        d="M10 46C10 60 23 67 25 81H36C36 69 29 58 19 46H10Z"
        fill={fill}
      />

      {/* Inner structural bridges */}
      <path d="M36 27H50V36H36V27Z" fill={fill} />
      <path d="M64 36H73V50H64V36Z" fill={fill} />
      <path d="M50 64H64V73H50V64Z" fill={fill} />
      <path d="M27 50H36V64H27V50Z" fill={fill} />

      {/* Central Carbon square + C */}
      <rect x="36" y="36" width="28" height="28" fill={centerBg} />
      <path
        d="M56.5 44.8C54.9 43 52.8 42.1 50.2 42.1C45.3 42.1 42.2 45.4 42.2 50C42.2 54.6 45.3 57.9 50.2 57.9C52.9 57.9 55 57 56.6 55.1L54 52.7C52.9 53.9 51.7 54.5 50.2 54.5C47.5 54.5 46 52.6 46 50C46 47.4 47.5 45.5 50.2 45.5C51.7 45.5 52.9 46.1 53.9 47.3L56.5 44.8Z"
        fill={fill}
      />
    </svg>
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
        className="h-9 w-9 shrink-0"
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
