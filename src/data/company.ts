export const COMPANY = {
  legalName: "Shri Shyam Corporation",
  brandName: "SS Carbon",
  tagline: "LESS CO2 MORE GREENARY",
  businessSummary:
    "Manufacturing of Recovered Carbon Black for the last several years in India.",
  productCategory: "Recovered Carbon Black (rCB)",
  origin: "India",
  certificationNote: "ISO 9001:2015 Certified Company (as stated on product packaging)",
  packagingReference: {
    brand: "SS Carbon",
    gradeShown: "PI",
    netWeight: "20 KG",
    formShown: "Powder",
    origin: "Made in India",
    image: "/assets/branding/original-ss-carbon-packaging.jpeg",
  },
  address: {
    line1: "G-322, Manda II, RIICO Industrial Area",
    city: "Jaipur",
    state: "Rajasthan",
    country: "India",
    full: "G-322, Manda II, RIICO Industrial Area, Jaipur, Rajasthan, India.",
  },
  contact: {
    phoneDisplay: "+91 9829011870",
    phoneHref: "tel:+919829011870",
    whatsappNumber: "919829011870",
    email: "khuntetasr@gmail.com",
    emailHref: "mailto:khuntetasr@gmail.com",
    phones: [
      {
        display: "+91 9829011870",
        href: "tel:+919829011870",
        whatsappNumber: "919829011870",
      },
      {
        display: "+91 96490 76667",
        href: "tel:+919649076667",
        whatsappNumber: "919649076667",
      },
    ],
    defaultWhatsAppMessage:
      "Hello Shri Shyam Corporation, I would like to enquire about SS Carbon Recovered Carbon Black grades.",
  },
  buyerRoles: [
    "Procurement Managers",
    "Industrial Manufacturers",
    "Raw Material Buyers",
    "Production Managers",
    "Technical Purchasing Teams",
    "Distributors & Bulk Buyers",
  ],
} as const;
