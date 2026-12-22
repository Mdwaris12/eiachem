/**
 * Industries and institutions served.
 *
 * `industries` powers the Industries pages and the home page industry marquee.
 * `summary` is the short intro and `applications` are listed on each industry page.
 * `institutions` powers the second strip on the home page.
 * Add, remove or reorder entries here and every page updates automatically.
 */

export const industries = [
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    summary:
      "QC and R&D labs in pharma units go through solvents and reagents quickly, and the grade has to match the test method every time.",
    applications: [
      "Assay and impurity testing in QC labs",
      "Raw material and finished product checks",
      "HPLC and GC mobile phase preparation",
      "Formulation and process development",
    ],
  },
  {
    slug: "universities-colleges",
    name: "Universities & Colleges",
    summary:
      "Teaching labs need a long list of common chemicals every semester, while research groups usually need smaller packs of higher grades.",
    applications: [
      "Undergraduate practical labs",
      "MSc and PhD research work",
      "Practical exams and department stock",
      "Instrument and analysis labs",
    ],
  },
  {
    slug: "research-laboratories",
    name: "Research Laboratories",
    summary:
      "Research work depends on consistent purity from one batch to the next, so the grade and brand stay the same through a project.",
    applications: [
      "Analytical method development",
      "Synthesis and sample preparation",
      "Standards for instrument calibration",
      "Long-term and repeat experiments",
    ],
  },
  {
    slug: "biotechnology",
    name: "Biotechnology",
    summary:
      "Biotech labs mostly need buffers, salts and molecular biology grade reagents, often in small packs that are used up fast.",
    applications: [
      "Buffer and media preparation",
      "DNA, RNA and protein work",
      "Electrophoresis and staining",
      "Cell culture support",
    ],
  },
  {
    slug: "food-testing",
    name: "Food & Beverage Testing",
    summary:
      "Food testing labs run routine checks every day, so they need a steady supply of standard reagents and solvents.",
    applications: [
      "Nutritional and composition analysis",
      "Residue and contaminant testing",
      "Moisture, fat and acidity tests",
      "In-house QA labs at food plants",
    ],
  },
  {
    slug: "water-treatment",
    name: "Water Treatment",
    summary:
      "Water testing and treatment needs indicators, titration reagents and treatment chemicals, from small kits to bulk quantities.",
    applications: [
      "Drinking water quality testing",
      "Hardness, chlorine and pH checks",
      "Effluent and ETP monitoring",
      "Treatment plant chemicals",
    ],
  },
  {
    slug: "environmental-testing",
    name: "Environmental Testing",
    summary:
      "Environmental labs test soil, air and water samples against set limits, which means using the reagents named in the standard methods.",
    applications: [
      "Soil and sediment analysis",
      "Air quality sampling",
      "Wastewater and effluent testing",
      "Pollution control board reporting",
    ],
  },
  {
    slug: "healthcare-diagnostics",
    name: "Healthcare & Diagnostics",
    summary:
      "Hospital and pathology labs need stains, fixatives and reagents they can count on for routine diagnostic work.",
    applications: [
      "Clinical chemistry reagents",
      "Staining and microscopy",
      "Sample preparation and fixing",
      "Hospital and pathology labs",
    ],
  },
];

/**
 * Types of institutions shown in the home page strip.
 * To show real customer names instead, replace these entries, for example
 * { name: "ABC University", logo: "/images/institutions/abc.png" }.
 * Leave `logo` as null to show the name as text.
 */
export const institutions = [
  { name: "Universities", logo: null },
  { name: "Engineering Colleges", logo: null },
  { name: "Pharmacy Colleges", logo: null },
  { name: "Pharma QC Labs", logo: null },
  { name: "Research Institutes", logo: null },
  { name: "Hospital Laboratories", logo: null },
  { name: "Food Testing Labs", logo: null },
  { name: "Water Testing Labs", logo: null },
];