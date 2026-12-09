export type ProductGrade = "PI" | "TR";
export type ProductForm = "Powder" | "Beads";

export interface ProductVariant {
  slug: string;
  id: string;
  name: string;
  shortName: string;
  grade: ProductGrade;
  form: ProductForm;
  image: string;
  imageAlt: string;
  isIllustrativeVisual: boolean;
  visualNotice: string;
  packagingNote: string;
  summary: string;
  overview: string;
  characteristics: string[];
  testingFocus: string[];
  potentialApplications: string[];
  specAvailability: string;
}

export const PRODUCTS: ProductVariant[] = [
  {
    slug: "pi-powder",
    id: "ss-carbon-pi-powder",
    name: "SS Carbon – PI Powder",
    shortName: "PI Powder",
    grade: "PI",
    form: "Powder",
    image: "/assets/products/pi-powder.jpg",
    imageAlt:
      "SS Carbon PI Powder — fine black Recovered Carbon Black powder manufactured by Shri Shyam Corporation",
    isIllustrativeVisual: false,
    visualNotice:
      "Based on authentic SS Carbon recovered carbon black powder reference.",
    packagingNote:
      "Supplied in 20 KG black industrial packaging marked SS Carbon Grade PI (Powder), Made in India.",
    summary:
      "Recovered Carbon Black Grade PI supplied in fine Powder form for industrial compounding, dispersion, and bulk raw material requirements.",
    overview:
      "SS Carbon – PI Powder is a Recovered Carbon Black (rCB) grade manufactured in India by Shri Shyam Corporation. Supplied in milled powder form, it is structured for industrial buyers seeking a consistent carbonaceous raw material for evaluation across rubber, coatings, ink, and polymer processing workflows.",
    characteristics: [
      "Grade identification: PI",
      "Physical form: Powder",
      "Country of origin: India",
      "Standard packaging reference: 20 KG bag (Grade PI Powder)",
      "Technical specifications available on request",
    ],
    testingFocus: [
      "Ash content & moisture checks",
      "pH & toluene transmittance",
      "Contamination screening",
      "Density & particle-size distribution",
    ],
    potentialApplications: [
      "Tyre Manufacturing",
      "Conveyor Belt Manufacturing",
      "Paints & Coatings",
      "Printing Inks",
      "Plastic Masterbatch",
    ],
    specAvailability: "Technical specifications available on request.",
  },
  {
    slug: "pi-beads",
    id: "ss-carbon-pi-beads",
    name: "SS Carbon – PI Beads",
    shortName: "PI Beads",
    grade: "PI",
    form: "Beads",
    image: "/assets/products/pi-beads.jpg",
    imageAlt:
      "Illustrative visual of SS Carbon PI Beads — spherical Recovered Carbon Black beads",
    isIllustrativeVisual: true,
    visualNotice:
      "Illustrative bead visual — representative representation until actual PI bead photography is supplied.",
    packagingNote:
      "Packaging format and net weight options confirmed upon bulk order enquiry.",
    summary:
      "Recovered Carbon Black Grade PI processed in Beads form to support cleaner material handling, automated dosing, and bulk industrial feeding.",
    overview:
      "SS Carbon – PI Beads delivers the PI grade of Recovered Carbon Black in a structured bead form manufactured by Shri Shyam Corporation in India. The beaded format is intended for industrial production lines where low-dust handling, controlled flowability, and hopper feeding are prioritized during technical evaluation.",
    characteristics: [
      "Grade identification: PI",
      "Physical form: Beads",
      "Country of origin: India",
      "Bead form designed for industrial handling & bulk feeding",
      "Technical specifications available on request",
    ],
    testingFocus: [
      "Ash content & moisture checks",
      "pH & toluene transmittance",
      "Bulk density & contamination screening",
      "Bead characteristics and fines assessment",
    ],
    potentialApplications: [
      "Tyre Manufacturing",
      "Conveyor Belt Manufacturing",
      "Plastic Masterbatch",
      "Paints & Coatings",
      "Printing Inks",
    ],
    specAvailability: "Technical specifications available on request.",
  },
  {
    slug: "tr-powder",
    id: "ss-carbon-tr-powder",
    name: "SS Carbon – TR Powder",
    shortName: "TR Powder",
    grade: "TR",
    form: "Powder",
    image: "/assets/products/tr-powder.jpg",
    imageAlt:
      "SS Carbon TR Powder — fine black Recovered Carbon Black powder grade TR",
    isIllustrativeVisual: false,
    visualNotice:
      "Based on authentic SS Carbon recovered carbon black powder reference.",
    packagingNote:
      "Packaging specifications and grade data sheet provided directly upon technical enquiry.",
    summary:
      "Recovered Carbon Black Grade TR supplied in Powder form for industrial formulation trials, pigmentation, and elastomer processing enquiries.",
    overview:
      "SS Carbon – TR Powder is the TR grade variant of Recovered Carbon Black manufactured by Shri Shyam Corporation in India. Offered in powder form, it supports industrial technical teams and procurement managers evaluating grade-specific suitability alongside sample trials and laboratory data requests.",
    characteristics: [
      "Grade identification: TR",
      "Physical form: Powder",
      "Country of origin: India",
      "Powder form for dispersion and compounding workflows",
      "Technical specifications available on request",
    ],
    testingFocus: [
      "Ash content & moisture checks",
      "pH & toluene transmittance",
      "Contamination screening",
      "Density & particle-size distribution",
    ],
    potentialApplications: [
      "Tyre Manufacturing",
      "Conveyor Belt Manufacturing",
      "Paints & Coatings",
      "Printing Inks",
      "Plastic Masterbatch",
    ],
    specAvailability: "Technical specifications available on request.",
  },
  {
    slug: "tr-beads",
    id: "ss-carbon-tr-beads",
    name: "SS Carbon – TR Beads",
    shortName: "TR Beads",
    grade: "TR",
    form: "Beads",
    image: "/assets/products/tr-beads.jpg",
    imageAlt:
      "Illustrative visual of SS Carbon TR Beads — spherical Recovered Carbon Black beads grade TR",
    isIllustrativeVisual: true,
    visualNotice:
      "Illustrative bead visual — representative representation until actual TR bead photography is supplied.",
    packagingNote:
      "Packaging details, sample dispatch, and grade sheet available on request.",
    summary:
      "Recovered Carbon Black Grade TR offered in Beads form for streamlined bulk handling, compounding, and automated industrial feeding.",
    overview:
      "SS Carbon – TR Beads provides Shri Shyam Corporation's TR Recovered Carbon Black grade in bead form. Developed for industrial manufacturers and raw material buyers who require beaded rCB for cleaner plant handling and controlled metering, subject to application-specific technical confirmation.",
    characteristics: [
      "Grade identification: TR",
      "Physical form: Beads",
      "Country of origin: India",
      "Bead form supporting cleaner bulk material handling",
      "Technical specifications available on request",
    ],
    testingFocus: [
      "Ash content & moisture checks",
      "pH & toluene transmittance",
      "Bulk density & contamination screening",
      "Bead characteristics and fines assessment",
    ],
    potentialApplications: [
      "Tyre Manufacturing",
      "Conveyor Belt Manufacturing",
      "Plastic Masterbatch",
      "Paints & Coatings",
      "Printing Inks",
    ],
    specAvailability: "Technical specifications available on request.",
  },
];

export function getProductBySlug(slug: string): ProductVariant | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string): ProductVariant[] {
  return PRODUCTS.filter((product) => product.slug !== slug);
}
