export type Role = {
  title: string;
  org: string;
  period: string;
  summary: string;
  isPlaceholder: boolean;
};

export const experience: Role[] = [
  {
    title: "Head of Growth Marketing",
    org: "Advantage Insurance Solutions",
    period: "2023 — present",
    summary:
      "Rebuilt the brokerage's lead funnel end to end — quote-request forms, agent follow-up cadence, and a retention email series. Full metrics live in the Insurance Brokerage case study once the source deck is migrated.",
    isPlaceholder: true,
  },
  {
    title: "Marketing Lead",
    org: "Joe's Home Stays",
    period: "2021 — 2023",
    summary:
      "Ran content and channel strategy for a boutique short-term rental group, coordinating blog distribution with seasonal booking pushes.",
    isPlaceholder: true,
  },
  {
    title: "Senior Account Strategist",
    org: "Verblio Professional Services",
    period: "2018 — 2021",
    summary:
      "Managed a portfolio of contractor and client accounts across content operations, standardizing briefs and QA before scaling the writer pool.",
    isPlaceholder: true,
  },
  {
    title: "Marketing Coordinator",
    org: "The Letters of Grace",
    period: "2016 — 2018",
    summary:
      "Built the initial search and marketing strategy for an independent stationery and correspondence brand.",
    isPlaceholder: true,
  },
];
