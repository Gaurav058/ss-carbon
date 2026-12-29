export type ProductGrade = "PI" | "TR" | "CO";
export type ProductForm = "Powder" | "Beads";

export interface ProductVariant {
  slug: string;
  id: string;
  name: string;
  shortName: string;
  grade: ProductGrade;
  gradeLabel: string;
  form: ProductForm;
  image: string;
  imageAlt: string;
  isIllustrativeVisual: boolean;
  visualNotice: string;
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
    gradeLabel: "PI",
    form: "Powder",
    image: "/assets/products/pi-powder.jpg",
    imageAlt:
      "SS Carbon PI Powder — fine black Recovered Carbon Black powder manufactured by Shri Shyam Corporation",
    isIllustrativeVisual: false,
    visualNotice:
      "Based on authentic SS Carbon recovered carbon black powder reference.",
    summary:
      "Recovered Carbon Black Grade PI supplied in fine Powder form for industrial compounding, dispersion, and bulk raw material requirements.",
    overview:
      "SS Carbon – PI Powder is a Recovered Carbon Black (rCB) grade manufactured in India by Shri Shyam Corporation. Supplied in milled powder form, it is structured for industrial buyers seeking a consistent carbonaceous raw material for evaluation across rubber, coatings, ink, and polymer processing workflows.",
    characteristics: [
      "Grade identification: PI",
      "Physical form: Powder",
      "Country of origin: India",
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
    gradeLabel: "PI",
    form: "Beads",
    image: "/assets/products/pi-beads.jpg",
    imageAlt:
      "Illustrative visual of SS Carbon PI Beads — spherical Recovered Carbon Black beads",
    isIllustrativeVisual: true,
    visualNotice:
      "Illustrative bead visual — representative representation until actual PI bead photography is supplied.",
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
    gradeLabel: "TR",
    form: "Powder",
    image: "/assets/products/tr-powder.jpg",
    imageAlt:
      "SS Carbon TR Powder — fine black Recovered Carbon Black powder grade TR",
    isIllustrativeVisual: false,
    visualNotice:
      "Based on authentic SS Carbon recovered carbon black powder reference.",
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
    gradeLabel: "TR",
    form: "Beads",
    image: "/assets/products/tr-beads.jpg",
    imageAlt:
      "Illustrative visual of SS Carbon TR Beads — spherical Recovered Carbon Black beads grade TR",
    isIllustrativeVisual: true,
    visualNotice:
      "Illustrative bead visual — representative representation until actual TR bead photography is supplied.",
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
  {
    slug: "co-powder",
    id: "ss-carbon-co-powder",
    name: "SS Carbon – CO Powder",
    shortName: "CO Powder",
    grade: "CO",
    gradeLabel: "CO (Coated)",
    form: "Powder",
    image: "/assets/products/co-powder.jpg",
    imageAlt:
      "Representative visual of SS Carbon CO Powder — Coated Recovered Carbon Black in Powder form",
    isIllustrativeVisual: false,
    visualNotice:
      "Representative recovered carbon black powder visual — grade-specific CO (Coated) imagery and details available on request.",
    summary:
      "Recovered Carbon Black Grade CO (Coated) supplied in Powder form by Shri Shyam Corporation. Product-specific technical details are provided directly on enquiry.",
    overview:
      "SS Carbon – CO Powder is the CO (Coated) Recovered Carbon Black grade supplied in Powder form by Shri Shyam Corporation in India. Grade-specific technical parameters, application guidance, and sample availability for CO Powder are shared directly upon technical enquiry until verified specifications are published.",
    characteristics: [
      "Grade identification: CO (Coated)",
      "Physical form: Powder",
      "Country of origin: India",
      "Technical specifications available on request",
    ],
    testingFocus: [],
    potentialApplications: [],
    specAvailability: "Technical specifications available on request.",
  },
  {
    slug: "co-beads",
    id: "ss-carbon-co-beads",
    name: "SS Carbon – CO Beads",
    shortName: "CO Beads",
    grade: "CO",
    gradeLabel: "CO (Coated)",
    form: "Beads",
    image: "/assets/products/co-beads.jpg",
    imageAlt:
      "Illustrative visual of SS Carbon CO Beads — Coated Recovered Carbon Black in Beads form",
    isIllustrativeVisual: true,
    visualNotice:
      "Illustrative bead visual — representative representation until actual CO (Coated) bead photography is supplied.",
    summary:
      "Recovered Carbon Black Grade CO (Coated) supplied in Beads form by Shri Shyam Corporation. Product-specific technical details are provided directly on enquiry.",
    overview:
      "SS Carbon – CO Beads is the CO (Coated) Recovered Carbon Black grade supplied in Beads form by Shri Shyam Corporation in India. Grade-specific technical parameters, handling characteristics, and trial availability for CO Beads are confirmed directly with our technical team upon request.",
    characteristics: [
      "Grade identification: CO (Coated)",
      "Physical form: Beads",
      "Country of origin: India",
      "Technical specifications available on request",
    ],
    testingFocus: [],
    potentialApplications: [],
    specAvailability: "Technical specifications available on request.",
  },
];

export function getProductBySlug(slug: string): ProductVariant | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

/**
 * Returns 3 related products covering the sibling form of the current grade
 * plus one variant from each of the other two grades so users can navigate
 * seamlessly across PI, TR, and CO (Coated).
 */
export function getRelatedProducts(slug: string): ProductVariant[] {
  const current = getProductBySlug(slug);
  if (!current) return PRODUCTS.slice(0, 3);

  const sameGradeSibling = PRODUCTS.find(
    (p) => p.grade === current.grade && p.slug !== current.slug
  );
  const otherGradesMatchingForm = PRODUCTS.filter(
    (p) => p.grade !== current.grade && p.form === current.form
  );

  return [sameGradeSibling, ...otherGradesMatchingForm].filter(
    (p): p is ProductVariant => Boolean(p)
  );
}
