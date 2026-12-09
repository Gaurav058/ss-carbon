"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NAV_ITEMS, PRODUCT_DROPDOWN_LINKS } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-[#101316]/95 backdrop-blur-md border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
            : "bg-gradient-to-b from-[#101316]/85 via-[#101316]/45 to-transparent border-b border-white/5"
        )}
      >
        <Container>
          <div className="flex h-16 lg:h-[76px] items-center justify-between gap-4">
            <BrandLogo variant="light" showTagline />

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-1 xl:gap-2"
              aria-label="Primary navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.href}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <div className="inline-flex items-center">
                        <Link
                          href={item.href}
                          className={cn(
                            "relative px-3 py-2 text-[13.5px] font-medium transition-colors inline-flex items-center gap-1",
                            isActive
                              ? "text-white"
                              : "text-[#D4D8D9] hover:text-white"
                          )}
                        >
                          {item.label}
                          {isActive && (
                            <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#4B9CCB]" />
                          )}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDropdownOpen((v) => !v)}
                          aria-expanded={dropdownOpen}
                          aria-haspopup="menu"
                          aria-label="Open products grade menu"
                          className="p-1 -ml-1 text-[#A3A9AA] hover:text-white transition-colors"
                        >
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 transition-transform duration-200",
                              dropdownOpen && "rotate-180"
                            )}
                          />
                        </button>
                      </div>

                      {dropdownOpen && (
                        <div
                          role="menu"
                          className="absolute left-0 top-full pt-2 w-72 z-50"
                        >
                          <div className="rounded-lg border border-white/15 bg-[#171A1C] p-2 shadow-2xl">
                            {PRODUCT_DROPDOWN_LINKS.map((sub, idx) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                role="menuitem"
                                onClick={() => setDropdownOpen(false)}
                                className={cn(
                                  "block rounded-md px-3.5 py-2.5 transition-colors",
                                  idx === 0 &&
                                    "border-b border-white/10 mb-1.5 pb-3",
                                  pathname === sub.href
                                    ? "bg-white/10 text-white"
                                    : "text-[#D4D8D9] hover:bg-white/5 hover:text-white"
                                )}
                              >
                                <div className="text-sm font-medium">
                                  {sub.label}
                                </div>
                                <div className="text-xs text-[#A3A9AA] mt-0.5">
                                  {sub.sublabel}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative px-3 py-2 text-[13.5px] font-medium transition-colors",
                      isActive
                        ? "text-white"
                        : "text-[#D4D8D9] hover:text-white"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#4B9CCB]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTA & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2 text-[13px] font-medium text-white hover:bg-white hover:text-[#101316] transition-all duration-200"
              >
                Get in Touch
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
