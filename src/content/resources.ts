export type ResourceTool = {
  slug: string;
  title: string;
  description: string;
};

export const RESOURCE_TOOLS: ResourceTool[] = [
  {
    slug: "deposit-calculator",
    title: "UK Tenancy Deposit Cap Calculator",
    description:
      "Work out the maximum lawful deposit for a rental, based on the Tenant Fees Act 2019.",
  },
  {
    slug: "bills-splitter",
    title: "Bills Splitter",
    description:
      "Split a total monthly bill across a household, evenly or by custom weighting.",
  },
  {
    slug: "affordability-guide",
    title: "Rent Affordability Guide",
    description:
      "Get a suggested rent range from your take-home pay using a standard budgeting guideline.",
  },
  {
    slug: "moving-checklist",
    title: "Moving-City Checklist & Cost Estimator",
    description:
      "A practical checklist for relocating, with typical UK cost ranges per category.",
  },
  {
    slug: "cost-comparison",
    title: "Renting Alone vs. Renting Together",
    description:
      "Compare the total monthly cost of two renting scenarios, using your own figures.",
  },
];
