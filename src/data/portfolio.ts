/** Work categories, and the projects that are not yet full case studies. */
export const categories = [
  { id: "all", label: "All" },
  { id: "b2c", label: "B2C / B2B2C" },
  { id: "fintech", label: "Fintech" },
  { id: "saas", label: "SaaS" },
  { id: "edtech", label: "EdTech" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "marketplace", label: "Marketplace" },
  { id: "healthtech", label: "HealthTech" },
  { id: "ai", label: "AI & Automation" },
] as const;

export type CategoryId = Exclude<(typeof categories)[number]["id"], "all">;

/** One entry per project; a project in several categories lists them here. */
export const projectCategories: Record<string, CategoryId[]> = {
  "jooi-ai": ["b2c", "saas", "ai"],
  "vibed-eu": ["b2c"],
  "shooty-referral": ["b2c", "saas"],
  "paytal-fintech": ["fintech"],
  "emozioni-edu": ["edtech"],
  "dijos-ordering": ["ecommerce"],
  "monkey-post": ["ai"],
  motobills: ["fintech"],
  "yelen-live": ["ecommerce"],
  "closer-fitness": [],
  "ywb-halal": [],
};

export interface Preview {
  slug: string;
  title: string;
  categories: CategoryId[];
  status: "Coming Soon" | "Launching Soon" | "NDA Protected" | "Mobile App coming soon";
  overview: string;
  features: string[];
  /** With a website, the card opens it and lists the features itself. */
  site?: string;
}

const soon = "A fuller overview will be shared closer to launch.";
const nda = "Details of this work are covered by a non-disclosure agreement.";

export const previews: Preview[] = [
  { slug: "powaj", title: "Powaj", categories: ["b2c"], status: "Coming Soon", overview: "An electricity-focused consumer product currently in development. More details will be shared closer to launch.", features: ["Real-time Powered reporting (currently under development)."] },
  { slug: "mavora", title: "Mavora", categories: ["healthtech"], status: "Launching Soon", overview: `A health technology product preparing to launch. ${soon}`, features: [] },
  { slug: "accountability-coach", title: "Accountability Coach", categories: ["edtech"], status: "Coming Soon", overview: `An education technology product in progress. ${soon}`, features: [] },
  { slug: "panicfreeze", title: "PanicFreeze", categories: ["fintech", "saas"], status: "NDA Protected", overview: `A financial software product. ${nda}`, features: [] },
  { slug: "icheta", title: "Icheta", categories: ["marketplace"], status: "NDA Protected", overview: `A social commerce marketplace connecting vendors and shoppers. ${nda}`, features: ["Vendor and shopper experiences", "Social commerce interaction"] },
  { slug: "motopay", title: "Motopay", categories: ["fintech"], status: "Mobile App coming soon", overview: "An all-in-one payments and marketplace product I worked on as a UX Product Designer at Motopay.", features: ["Scan to pay", "Connect", "Shop"], site: "https://share.google/31y2s2tNU0pyCFXls" },
];
