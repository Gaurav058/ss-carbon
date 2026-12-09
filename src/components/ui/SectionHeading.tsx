import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  accent?: "blue" | "green" | "neutral";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  accent = "blue",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDarkSurface = tone === "dark";
  const lineColor =
    accent === "green"
      ? "bg-[#76A987]"
      : accent === "blue"
        ? "bg-[#4B9CCB]"
        : "bg-[#A3A9AA]";

  const eyebrowColor =
    accent === "green"
      ? isDarkSurface
        ? "text-[#76A987]"
        : "text-[#4E7D5E]"
      : accent === "blue"
        ? isDarkSurface
          ? "text-[#4B9CCB]"
          : "text-[#347CA6]"
        : isDarkSurface
          ? "text-[#A3A9AA]"
          : "text-[#646B6E]";

  return (
    <div
      className={cn(
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 mb-4",
          align === "center" && "justify-center"
        )}
      >
        <span className={cn("h-[2px] w-7", lineColor)} aria-hidden="true" />
        <span
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.18em]",
            eyebrowColor
          )}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          "font-display font-bold tracking-[-0.025em] leading-[1.12]",
          "text-[clamp(1.875rem,3.4vw,3rem)]",
          isDarkSurface ? "text-white" : "text-[#101316]"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base md:text-[17px] leading-[1.65] max-w-2xl",
            align === "center" && "mx-auto",
            isDarkSurface ? "text-[#A3A9AA]" : "text-[#4E5457]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
