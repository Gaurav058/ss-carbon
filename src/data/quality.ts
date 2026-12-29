export interface TestingCategory {
  id: string;
  title: string;
  summary: string;
  parameters: string[];
  note: string;
}

export const QUALITY_CATEGORIES: TestingCategory[] = [
  {
    id: "composition-and-quality",
    title: "Composition and Quality",
    summary:
      "Ash, moisture, pH, toluene transmittance and contamination checks.",
    parameters: [
      "Ash content",
      "Moisture content",
      "pH value",
      "Toluene transmittance",
      "Contamination screening",
    ],
    note: "Standard analytical checks relevant to evaluating recovered carbon black purity and thermal recovery consistency.",
  },
  {
    id: "particle-and-bulk-properties",
    title: "Particle and Bulk Properties",
    summary:
      "Density and particle-size distribution, as applicable to the grade.",
    parameters: [
      "Bulk & pour density",
      "Particle-size distribution",
      "Form consistency (Powder / Beads)",
    ],
    note: "Assessed according to product form to support dispersion behaviour, hopper flow, and compounding repeatability.",
  },
  {
    id: "bead-characteristics",
    title: "Bead Characteristics",
    summary:
      "Bead properties and fines for bead grades.",
    parameters: [
      "Bead uniformity & integrity",
      "Fines content",
      "Handling & feeding behaviour",
    ],
    note: "Specifically relevant to SS Carbon PI Beads, TR Beads, and CO Beads for low-dust industrial transfer.",
  },
];

export const QUALITY_DISCLAIMER =
  "The parameters listed above represent standard industry testing categories relevant to Recovered Carbon Black (rCB) evaluation, not published specification values or guaranteed test results. Request the grade data sheet, available test results, or a material sample directly from Shri Shyam Corporation.";
