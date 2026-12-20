"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, MessageSquare, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { NAV_ITEMS, PRODUCT_DROPDOWN_LINKS } from "@/data/navigation";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [productsExpanded, setProductsExpanded] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-[#101316] border-l border-white/10 text-white shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 shrink-0">
          <BrandLogo variant="light" asLink={false} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-5 py-6 space-y-1" aria-label="Mobile menu">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.hasDropdown) {
              return (
                <div key={item.href} className="border-b border-white/10 pb-2 mb-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "py-3 text-base font-medium transition-colors",
                        isActive ? "text-[#4B9CCB]" : "text-white hover:text-[#4B9CCB]"
                      )}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setProductsExpanded((prev) => !prev)}
                      aria-expanded={productsExpanded}
                      aria-label="Toggle product grades"
                      className="p-2 text-[#A3A9AA] hover:text-white"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          productsExpanded && "rotate-180"
                        )}
                      />
                    </button>
                  </div>

                  {productsExpanded && (
                    <div className="pl-3 pb-2 space-y-1 border-l border-white/15 ml-1">
                      {PRODUCT_DROPDOWN_LINKS.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={onClose}
                          className={cn(
                            "block py-2 px-3 rounded-md text-sm transition-colors",
                            pathname === sub.href
                              ? "bg-white/10 text-white font-medium"
                              : "text-[#A3A9AA] hover:text-white hover:bg-white/5"
                          )}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "block py-3 text-base font-medium border-b border-white/10 transition-colors",
                  isActive ? "text-[#4B9CCB]" : "text-white hover:text-[#4B9CCB]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-5 py-6 border-t border-white/10 bg-[#171A1C] space-y-2.5 shrink-0">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-full bg-white text-[#101316] h-11 text-sm font-semibold hover:bg-[#ECECE7] transition-colors"
          >
            Get in Touch
          </Link>
          {COMPANY.contact.phones.map((phone) => (
            <a
              key={phone.whatsappNumber}
              href={buildWhatsAppUrl(
                COMPANY.contact.defaultWhatsAppMessage,
                phone.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#76A987]/50 text-[#76A987] h-10 text-xs font-medium hover:bg-[#76A987]/10 transition-colors"
            >
              <MessageSquare className="h-3.5 w-3.5 shrink-0" />
              WhatsApp: {phone.display}
            </a>
          ))}
          <div className="pt-2 space-y-1.5 border-t border-white/10">
            {COMPANY.contact.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="flex items-center justify-center gap-2 text-xs text-[#A3A9AA] hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                {phone.display}
              </a>
            ))}
            <a
              href={COMPANY.contact.emailHref}
              className="flex items-center justify-center gap-2 text-xs text-[#A3A9AA] hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              {COMPANY.contact.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
