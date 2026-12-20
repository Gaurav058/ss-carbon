import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/data/company";
import { NAV_ITEMS } from "@/data/navigation";
import { PRODUCTS } from "@/data/products";
import { APPLICATIONS } from "@/data/applications";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-[#101316] text-white border-t border-white/10">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Company Overview */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-[#A3A9AA] max-w-sm">
              <strong className="font-semibold text-white">
                {COMPANY.legalName}
              </strong>{" "}
              — {COMPANY.businessSummary}
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#171A1C] px-3 py-2 text-xs text-[#D4D8D9]">
              <span className="h-2 w-2 rounded-full bg-[#76A987]" />
              <span>ISO 9001:2015 Certified Company (Packaging Reference)</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3A9AA] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#D4D8D9] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Industries */}
          <div className="lg:col-span-3 space-y-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3A9AA] mb-4">
                Product Grades
              </h3>
              <ul className="space-y-2.5 text-sm">
                {PRODUCTS.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-[#D4D8D9] hover:text-[#4B9CCB] transition-colors"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3A9AA] mb-4">
                Target Industries
              </h3>
              <ul className="space-y-2 text-xs text-[#A3A9AA]">
                {APPLICATIONS.map((app) => (
                  <li key={app.slug}>
                    <Link
                      href={`/applications#${app.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {app.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Enquiry */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3A9AA]">
              Business Enquiries
            </h3>

            <div className="space-y-3.5 text-sm text-[#D4D8D9]">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-1" />
                <p className="leading-relaxed">{COMPANY.address.full}</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-1" />
                <div className="flex flex-col gap-1.5">
                  {COMPANY.contact.phones.map((phone) => (
                    <a
                      key={phone.whatsappNumber}
                      href={phone.href}
                      className="hover:text-white transition-colors font-medium"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#4B9CCB] shrink-0" />
                <a
                  href={COMPANY.contact.emailHref}
                  className="hover:text-white transition-colors font-medium break-all"
                >
                  {COMPANY.contact.email}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#101316] h-10 px-5 text-xs font-semibold tracking-[0.04em] hover:bg-[#ECECE7] transition-colors"
              >
                Send Business Enquiry
                <ArrowUpRight className="h-3.5 w-3.5" />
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
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#76A987]/50 text-[#76A987] h-10 px-4 text-xs font-medium hover:bg-[#76A987]/10 transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                  WhatsApp: {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Origin Bar */}
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A3A9AA]">
          <p>
            © 2026 {COMPANY.legalName}. Brand:{" "}
            <span className="text-white font-medium">{COMPANY.brandName}</span>.
            All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-white font-medium">Made in India</span>
            <span className="text-white/25">|</span>
            <span className="text-[#76A987]">{COMPANY.tagline}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
