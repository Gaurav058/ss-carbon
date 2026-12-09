export interface IndustryApplication {
  slug: string;
  name: string;
  shortName: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  industryContext: string;
  rcbRelevance: string;
  formNote: string;
}

export const APPLICATIONS: IndustryApplication[] = [
  {
    slug: "tyre-manufacturing",
    name: "Tyre Manufacturing",
    shortName: "Tyre Manufacturing",
    image: "/assets/applications/tyre-manufacturing.jpg",
    imageAlt: "Heavy-duty black rubber tyre tread in industrial manufacturing environment",
    shortDescription:
      "Target industrial sector for rubber compounding and elastomer formulation trials using recovered carbon black.",
    industryContext:
      "Tyre and automotive rubber manufacturers rely on carbon-based fillers and reinforcing agents across tread, sidewall, and inner-liner compound formulations.",
    rcbRelevance:
      "Recovered Carbon Black (rCB) is evaluated by tyre compounders as a circular carbonaceous raw material within rubber mixing processes, subject to grade-specific technical validation and compound testing.",
    formNote:
      "Available for technical evaluation in both Powder and Beads forms across P1 and TR grades.",
  },
  {
    slug: "conveyor-belt-manufacturing",
    name: "Conveyor Belt Manufacturing",
    shortName: "Conveyor Belt Manufacturing",
    image: "/assets/applications/conveyor-belt.jpg",
    imageAlt: "Industrial black rubber conveyor belt system over precision steel rollers",
    shortDescription:
      "Serving industrial rubber belt producers evaluating consistent carbon black grades for heavy-duty belting compounds.",
    industryContext:
      "Conveyor belt manufacturing demands durable elastomer compounds engineered for continuous industrial transport across mining, logistics, and bulk-handling operations.",
    rcbRelevance:
      "Industrial rubber compounders assess recovered carbon black as part of cost-effective, resource-responsible raw material sourcing strategies, subject to mechanical and batch consistency verification.",
    formNote:
      "Grade selection and form suitability (Powder or Beads) confirmed in consultation with your technical team.",
  },
  {
    slug: "paints-and-coatings",
    name: "Paints & Coatings",
    shortName: "Paints & Coatings",
    image: "/assets/applications/paints-coatings.jpg",
    imageAlt: "Deep black industrial protective coating swirling inside a stainless steel mixing vessel",
    shortDescription:
      "Supplied for industrial pigment dispersion evaluation across protective, industrial, and dark-tone coatings.",
    industryContext:
      "Industrial paints and protective coatings require stable black pigment sources compatible with dispersion mills, resin systems, and batch quality standards.",
    rcbRelevance:
      "Recovered Carbon Black in fine powder form may be evaluated by coating formulators looking for alternative black carbonaceous pigments, subject to particle-size and dispersion testing.",
    formNote:
      "Powder grades (P1 Powder and TR Powder) are typically prioritized for milling and dispersion trials.",
  },
  {
    slug: "printing-inks",
    name: "Printing Inks",
    shortName: "Printing Inks",
    image: "/assets/applications/printing-inks.jpg",
    imageAlt: "Glossy black industrial printing ink flowing over steel processing rollers",
    shortDescription:
      "Potential raw material input for black ink formulations subject to particle fineness and dispersion testing.",
    industryContext:
      "Commercial and packaging printing ink manufacturers require controlled black pigment characteristics, low contamination levels, and predictable rheology.",
    rcbRelevance:
      "Technical teams in ink manufacturing can evaluate SS Carbon powder grades against internal fineness, moisture, and toluene transmittance requirements prior to production adoption.",
    formNote:
      "Sample quantities and technical parameter sheets are available for laboratory trial evaluation.",
  },
  {
    slug: "plastic-masterbatch",
    name: "Plastic Masterbatch",
    shortName: "Plastic Masterbatch",
    image: "/assets/applications/plastic-masterbatch.jpg",
    imageAlt: "Uniform black polymer masterbatch granules under dark industrial lighting",
    shortDescription:
      "Evaluated by masterbatch compounders for polymer colouring, extrusion feeding, and carrier compatibility.",
    industryContext:
      "Plastic masterbatch producers compound concentrated pigments and additives into polymer carriers for film, moulding, pipe, and sheet extrusion applications.",
    rcbRelevance:
      "Recovered Carbon Black in Powder or Beads form is explored by masterbatch manufacturers seeking circular black raw materials, subject to filter-pressure and dispersion evaluation.",
    formNote:
      "Both Powder and Beads forms are available for compounding and extrusion trials.",
  },
];
