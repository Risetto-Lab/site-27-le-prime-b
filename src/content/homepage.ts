export const HERO = {
  headline: "Hotel feel. Home comfort.",
  subhead:
    "A new kind of rental home, built by people who plan to live in one themselves.",
};

export const IDEA = {
  label: "The idea",
  paragraphs: [
    "L&E Prime Properties started with a simple frustration: professional rentals so often feel like an afterthought, a spare bedroom, a leftover sofa, a landlord you've never met. We didn't think it had to be that way.",
    "So we're building it differently. Rather than scaling fast, we're buying and renovating one home at a time, doing the work properly before we take on the next. It's slower, but it means every detail gets the attention it deserves.",
    "We don't have a location or a launch date to share yet. We're still in the early, unglamorous stages of getting the first one right. But we wanted a place to explain what we're building, and why, before we get there.",
  ],
};

export type TenantOfferCard = {
  id: string;
  title: string;
  description: string;
};

export const TENANT_OFFER: TenantOfferCard[] = [
  {
    id: "bedroom",
    title: "Private bedroom",
    description:
      "A proper room of your own, not an afterthought squeezed into leftover space, but designed for actual daily life.",
  },
  {
    id: "living",
    title: "Living space",
    description:
      "Shared areas that feel considered rather than furnished as a formality, somewhere you'd actually want to spend an evening.",
  },
  {
    id: "workspace",
    title: "Workspace corner",
    description:
      "A quiet spot built for focus, because so much of working life now happens at home.",
  },
  {
    id: "kitchen",
    title: "Kitchen",
    description:
      "A kitchen that's genuinely usable, with enough space and equipment to cook properly, not just reheat.",
  },
  {
    id: "location",
    title: "Location & transport",
    description:
      "Wherever we end up, easy access to transport links and everyday essentials is non-negotiable.",
  },
];

export type CompareRow = {
  feature: string;
  typical: string;
  standard: string;
};

export const COMPARE_ROWS: CompareRow[] = [
  {
    feature: "Deposit",
    typical: "Protection not always obvious",
    standard: "Protected in a government-backed scheme from day one",
  },
  {
    feature: "Contract terms",
    typical: "Verbal promises, unclear terms",
    standard: "Transparent written tenancy terms",
  },
  {
    feature: "Safety checks",
    typical: "Sometimes overlooked",
    standard: "Gas, electrical and fire inspections kept current",
  },
  {
    feature: "Living spaces",
    typical: "Whatever's left over",
    standard: "Designed as a real living space",
  },
  {
    feature: "Management",
    typical: "Passed between agents, hard to reach",
    standard: "Direct contact with the people who actually own it",
  },
];

export const WHO_ITS_FOR = {
  label: "Who it's for",
  paragraphs: [
    "We're building for people relocating for work who want somewhere that feels like home from the first night, not a stopgap while they figure out the city.",
    "For people who want an actual home rather than just a room, somewhere with a living space worth living in, not just a bed to sleep in between commutes.",
    "And for people who've had enough of landlord neglect: chasing repairs, chasing deposits, chasing anyone who'll actually pick up the phone.",
    "We can't put a number on who qualifies, and we're not going to try. If any of that sounds familiar, we'd like to hear from you.",
  ],
};

export const ABOUT = {
  label: "About",
  paragraph:
    "L&E Prime Properties Ltd was founded by three co-founders who wanted to do rental housing differently: slowly, properly, and with tenants treated as people rather than line items. We're a small, active UK company in the early stages of finding and renovating our first property.",
};
