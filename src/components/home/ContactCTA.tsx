import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/lib/utils";

interface ContactCTAProps {
  title?: string;
  description?: string;
}

export function ContactCTA({
  title = "Looking for Recovered Carbon Black for Your Business?",
  description = "Connect with Shri Shyam Corporation to discuss product grades, material requirements and business enquiries.",
}: ContactCTAProps) {
  return (
    <section className="bg-[#101316] text-white py-20 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-carbon-grid opacity-30 pointer-events-none" />
      <Container className="relative z-10">
        <Reveal>
          <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#171A1C] to-[#252A2D]/70 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#4B9CCB]" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4B9CCB]">
                    B2B Supply &amp; Technical Enquiries
                  </span>
                </div>
                <h2 className="font-display font-bold tracking-[-0.025em] leading-[1.12] text-[clamp(1.75rem,3.2vw,2.75rem)] text-white">
                  {title}
                </h2>
                <p className="text-base md:text-[17px] leading-[1.65] text-[#C7CCCD] max-w-xl">
                  {description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#101316] px-7 h-12 text-sm font-semibold hover:bg-[#ECECE7] transition-colors"
                  >
                    Send an Enquiry
                    <ArrowRight className="h-4 w-4" />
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
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#76A987]/60 bg-[#76A987]/10 text-[#76A987] px-5 h-12 text-sm font-semibold hover:bg-[#76A987] hover:text-[#101316] transition-colors"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0" />
                      WhatsApp: {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10 space-y-5">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A3A9AA] mb-2">
                    Manufacturer
                  </div>
                  <div className="font-display text-lg font-bold text-white">
                    {COMPANY.legalName}
                  </div>
                  <div className="text-xs text-[#76A987] font-medium mt-0.5">
                    Brand: {COMPANY.brandName}
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm text-[#D4D8D9]">
                  <MapPin className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-1" />
                  <span>{COMPANY.address.full}</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-[#D4D8D9]">
                  <Phone className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-1" />
                  <div className="flex flex-col gap-1.5">
                    {COMPANY.contact.phones.map((phone) => (
                      <a
                        key={phone.whatsappNumber}
                        href={phone.href}
                        className="font-semibold text-white hover:text-[#4B9CCB] transition-colors"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-[#D4D8D9]">
                  <Mail className="h-4 w-4 text-[#4B9CCB] shrink-0" />
                  <a
                    href={COMPANY.contact.emailHref}
                    className="font-semibold text-white hover:text-[#4B9CCB] transition-colors break-all"
                  >
                    {COMPANY.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
