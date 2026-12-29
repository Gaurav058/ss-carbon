import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ContactFormWrapper } from "@/components/forms/ContactFormWrapper";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/lib/utils";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const CONTACT_TITLE = "Contact & B2B Enquiries";
const CONTACT_DESCRIPTION =
  "Contact Shri Shyam Corporation in Jaipur, Rajasthan, India for SS Carbon Recovered Carbon Black enquiries, grade data sheets, and sample discussions. Phone: +91 9829011870 / +91 96490 76667 | Email: khuntetasr@gmail.com.";

export const metadata: Metadata = buildPageMetadata({
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  path: "/contact",
  keywords: [
    "SS Carbon Contact",
    "Shri Shyam Corporation Jaipur",
    "Buy Recovered Carbon Black India",
    "Request rCB Sample",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: `${CONTACT_TITLE} | SS Carbon`,
          description: CONTACT_DESCRIPTION,
          path: "/contact",
          type: "ContactPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ],
        })}
      />
      <PageHero
        eyebrow="Business & Technical Enquiries"
        title="Connect with Shri Shyam Corporation."
        description="Discuss product grades (PI, TR, and CO (Coated)), physical form preferences (Powder or Beads), grade data sheets, or commercial supply requirements directly with our team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-[#F5F5F1] text-[#101316] py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Company Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#DCDCD6] bg-[#101316] text-white p-7 sm:p-8 space-y-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4B9CCB] mb-2">
                    Manufacturer Details
                  </div>
                  <h2 className="font-display text-2xl font-bold">
                    {COMPANY.legalName}
                  </h2>
                  <p className="text-sm text-[#A3A9AA] mt-1">
                    Product Brand:{" "}
                    <span className="text-white font-semibold">
                      {COMPANY.brandName}
                    </span>
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A3A9AA]">
                        Manufacturing Address
                      </div>
                      <p className="mt-1 text-[#E4E7E7] leading-relaxed">
                        {COMPANY.address.line1},
                        <br />
                        {COMPANY.address.city}, {COMPANY.address.state},{" "}
                        {COMPANY.address.country}.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A3A9AA]">
                        Phone / Direct Enquiries
                      </div>
                      <div className="mt-1.5 flex flex-col gap-1.5">
                        {COMPANY.contact.phones.map((phone) => (
                          <a
                            key={phone.whatsappNumber}
                            href={phone.href}
                            className="inline-block text-base font-semibold text-white hover:text-[#4B9CCB] transition-colors"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="h-4 w-4 text-[#4B9CCB] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A3A9AA]">
                        Email Enquiries
                      </div>
                      <a
                        href={COMPANY.contact.emailHref}
                        className="mt-1 inline-block text-base font-semibold text-white hover:text-[#4B9CCB] transition-colors break-all"
                      >
                        {COMPANY.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <ShieldCheck className="h-4 w-4 text-[#76A987] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A3A9AA]">
                        Quality Reference
                      </div>
                      <p className="mt-1 text-xs text-[#C7CCCD]">
                        ISO 9001:2015 Certified Company (as stated on product
                        packaging)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  {COMPANY.contact.phones.map((phone) => (
                    <a
                      key={phone.whatsappNumber}
                      href={buildWhatsAppUrl(
                        COMPANY.contact.defaultWhatsAppMessage,
                        phone.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#76A987] text-[#101316] h-11 text-sm font-semibold hover:bg-[#619673] transition-colors"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0" />
                      WhatsApp Enquiry ({phone.display})
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#DCDCD6] bg-white p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#347CA6]">
                  <Clock className="h-4 w-4" />
                  <span>Who Should Reach Out</span>
                </div>
                <p className="text-sm leading-relaxed text-[#4E5457]">
                  We work with procurement managers, industrial manufacturers,
                  raw material buyers, production managers, technical purchasing
                  teams, and bulk distributors evaluating Recovered Carbon Black.
                </p>
              </div>
            </div>

            {/* Right Interactive B2B Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#DCDCD6] bg-white p-7 sm:p-10 shadow-sm">
                <div className="mb-8 pb-5 border-b border-[#ECECE7]">
                  <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#347CA6] mb-1.5">
                    B2B Enquiry Form
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101316]">
                    Send Your Material Requirement
                  </h2>
                  <p className="mt-2 text-sm text-[#4E5457]">
                    Complete the fields below to validate your enquiry and
                    launch a pre-formatted WhatsApp message directly to Shri
                    Shyam Corporation.
                  </p>
                </div>

                <Suspense
                  fallback={
                    <div className="py-12 text-sm text-[#646B6E]">
                      Loading enquiry form...
                    </div>
                  }
                >
                  <ContactFormWrapper />
                </Suspense>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
