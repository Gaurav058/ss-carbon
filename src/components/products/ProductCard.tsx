import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductVariant } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: ProductVariant;
  showSecondaryCta?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  showSecondaryCta = false,
  className,
}: ProductCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col justify-between bg-white border border-[#DCDCD6] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#101316]/40 hover:shadow-[0_18px_40px_rgba(16,19,22,0.08)]",
        className
      )}
    >
      <div>
        {/* Studio Image Frame */}
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-[4/3] w-full overflow-hidden bg-[#ECECE7]"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          {/* Grade & Form Overlay Tags */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-sm bg-[#101316]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
              Grade {product.gradeLabel}
            </span>
            <span
              className={cn(
                "inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]",
                product.form === "Powder"
                  ? "bg-white/95 text-[#101316] border border-[#DCDCD6]"
                  : "bg-[#252A2D]/90 text-[#4B9CCB] border border-white/10"
              )}
            >
              {product.form}
            </span>
          </div>

          {product.isIllustrativeVisual && (
            <div className="absolute bottom-2.5 right-2.5">
              <span className="inline-flex items-center rounded-sm bg-[#101316]/80 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#D4D8D9] backdrop-blur-sm">
                Illustrative bead visual
              </span>
            </div>
          )}
        </Link>

        {/* Card Content */}
        <div className="p-6">
          <div className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#347CA6] mb-1.5">
            Recovered Carbon Black • {product.form}
          </div>
          <h3 className="font-display text-xl font-bold text-[#101316] tracking-[-0.015em]">
            <Link
              href={`/products/${product.slug}`}
              className="hover:text-[#347CA6] transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4E5457]">
            {product.summary}
          </p>
          <p className="mt-3 pt-3 border-t border-[#ECECE7] text-xs font-medium text-[#646B6E]">
            {product.specAvailability}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 pb-6 pt-1 flex flex-wrap items-center gap-3">
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#101316] text-white px-5 h-10 text-xs font-semibold tracking-[0.03em] hover:bg-[#252A2D] transition-colors"
        >
          View Product
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {showSecondaryCta && (
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center justify-center rounded-full border border-[#101316]/25 text-[#101316] px-4 h-10 text-xs font-semibold hover:border-[#101316] hover:bg-[#101316]/5 transition-colors"
          >
            Request Info
          </Link>
        )}
      </div>
    </article>
  );
}
