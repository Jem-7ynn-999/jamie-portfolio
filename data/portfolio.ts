export type CaseStudy = {
  slug: string;
  client: string;
  category: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string }[];
  isPlaceholder: boolean;
};

export const portfolio: CaseStudy[] = [
  {
    slug: "advantage-insurance-solutions",
    client: "Advantage Insurance Solutions",
    category: "Insurance Brokerage",
    headline: "Turning cold quote requests into a working referral engine",
    description:
      "A lead-scoring and follow-up rebuild for an independent brokerage, aimed at cutting the days-to-first-contact gap that was losing quotes to competitors.",
    metrics: [
      { label: "Quote-to-bind rate", value: "+11.4 pts" },
      { label: "First response time", value: "38 hrs → 6 hrs" },
      { label: "Referral share of new policies", value: "27%" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "joes-home-stays",
    client: "Joe's Home Stays",
    category: "Hospitality",
    headline: "A 2026 booking strategy built around shoulder-season demand",
    description:
      "Blog and email distribution strategy designed to smooth out the group's revenue curve outside of peak summer weeks.",
    metrics: [
      { label: "Shoulder-season occupancy", value: "+16%" },
      { label: "Direct booking share", value: "41%" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "verblio-professional-services",
    client: "Verblio Professional Services",
    category: "B2B Content Operations",
    headline: "Standardizing briefs across a distributed contractor workload",
    description:
      "Workload and quality-control system covering brief templates, contractor onboarding, and client account management.",
    metrics: [
      { label: "Revision rate", value: "-22%" },
      { label: "Active accounts managed", value: "19" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "the-letters-of-grace",
    client: "The Letters of Grace",
    category: "Independent Retail",
    headline: "Search and content strategy for an independent stationery brand",
    description:
      "Comprehensive marketing and search strategy covering on-site content, seasonal campaigns, and organic discovery.",
    metrics: [
      { label: "Organic sessions", value: "+63%" },
      { label: "Newsletter list growth", value: "+2,140" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "bean-there",
    client: "Bean There",
    category: "Food & Beverage",
    headline: "Case study pending — source materials not yet available",
    description: "Placeholder entry. Swap in the real write-up when the source documents are ready.",
    metrics: [],
    isPlaceholder: true,
  },
  {
    slug: "super-lola",
    client: "Super Lola",
    category: "Consumer Brand",
    headline: "Case study pending — source materials not yet available",
    description: "Placeholder entry. Swap in the real write-up when the source documents are ready.",
    metrics: [],
    isPlaceholder: true,
  },
];
