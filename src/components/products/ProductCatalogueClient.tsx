"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, ProductVariant } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

type FilterKey = "ALL" | "PI" | "TR" | "CO" | "Powder" | "Beads";

const FILTERS: { key: FilterKey; label: string; count: number }[] = [
  { key: "ALL", label: "All Products", count: PRODUCTS.length },
  {
    key: "PI",
    label: "PI",
    count: PRODUCTS.filter((p) => p.grade === "PI").length,
  },
  {
    key: "TR",
    label: "TR",
    count: PRODUCTS.filter((p) => p.grade === "TR").length,
  },
  {
    key: "CO",
    label: "CO (Coated)",
    count: PRODUCTS.filter((p) => p.grade === "CO").length,
  },
  {
    key: "Powder",
    label: "Powder",
    count: PRODUCTS.filter((p) => p.form === "Powder").length,
  },
  {
    key: "Beads",
    label: "Beads",
    count: PRODUCTS.filter((p) => p.form === "Beads").length,
  },
];

export function ProductCatalogueClient() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("ALL");

  const filteredProducts: ProductVariant[] = useMemo(() => {
    switch (activeFilter) {
      case "PI":
        return PRODUCTS.filter((p) => p.grade === "PI");
      case "TR":
        return PRODUCTS.filter((p) => p.grade === "TR");
      case "CO":
        return PRODUCTS.filter((p) => p.grade === "CO");
      case "Powder":
        return PRODUCTS.filter((p) => p.form === "Powder");
      case "Beads":
        return PRODUCTS.filter((p) => p.form === "Beads");
      default:
        return PRODUCTS;
    }
  }, [activeFilter]);

  return (
    <div className="space-y-10">
      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCDCD6]">
        <div
          role="tablist"
          aria-label="Filter recovered carbon black products"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.key)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 h-10 text-xs font-semibold uppercase tracking-[0.08em] transition-all cursor-pointer",
                  isSelected
                    ? "bg-[#101316] text-white shadow-sm"
                    : "bg-white text-[#252A2D] border border-[#DCDCD6] hover:border-[#101316]"
                )}
              >
                <span>{filter.label}</span>
                <span
                  className={cn(
                    "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px]",
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-[#ECECE7] text-[#4E5457]"
                  )}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-[#646B6E]">
          Showing {filteredProducts.length} of {PRODUCTS.length} confirmed SS
          Carbon variants
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.slug} product={product} showSecondaryCta />
        ))}
      </div>

      {/* Form Distinction & Specification Notice */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="rounded-xl border border-[#DCDCD6] bg-white p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#347CA6] mb-2">
            Physical Form Note — Powder vs Beads
          </div>
          <p className="text-sm leading-relaxed text-[#4E5457]">
            Powder visuals reference authentic Recovered Carbon Black powder
            supplied by Shri Shyam Corporation. Bead product cards display a
            clearly labelled illustrative bead visual until actual bead
            photographs are supplied.
          </p>
        </div>

        <div className="rounded-xl border border-[#DCDCD6] bg-white p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#4E7D5E] mb-2">
            Grade Specifications Policy
          </div>
          <p className="text-sm leading-relaxed text-[#4E5457]">
            Numerical chemical and physical specifications (ash, moisture, surface
            area, density, particle size) are not generalized online. Technical
            specifications are provided directly upon request for your required
            grade.
          </p>
        </div>
      </div>
    </div>
  );
}
