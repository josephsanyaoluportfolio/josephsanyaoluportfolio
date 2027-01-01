export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  featured: boolean;
  role: string;
  timeline: string;
  tags: string[];
  liveUrl?: string;
  coverImage?: string;
  overview: string;
  problemGoal: string;
  roleDetail: string;
  researchInsights: string[];
  designExploration: string;
  finalSolution: string;
  keyDecisions: string[];
  outcomeReflection: string;
  improveNext: string[];
  explorationLabels?: string[];
  explorationCaptions?: Record<string, string>;
  viewFullIdeaUrl?: string;
  viewFullIdeaLabel?: string;
  successMetrics?: string[];
  outcomeHighlight?: { before: string; accent: string; after: string };
  outcomeMetrics?: string[];
}

export const projects: Project[] = [
  {
    slug: "jooi-ai",
    title: "Jooi AI",
    category: "AI & Automation • SaaS",
    description: "An AI-powered dental receptionist that answers everyday enquiries, hands over to a person when needed and moves from chat to call.",
    featured: false,
    role: "Product Designer & Builder",
    timeline: "Independent project",
    tags: ["Web App (Responsive)", "AI", "Automation"],
    // The full story lives on its own page (JooiCaseStudy)
    overview: "",
    problemGoal: "",
    roleDetail: "",
    researchInsights: [],
    designExploration: "",
    finalSolution: "",
    keyDecisions: [],
    outcomeReflection: "",
    improveNext: [],
  },
  {
    slug: "vibed-eu",
    title: "Vibed EU",
    category: "Mobile App - Web App (Responsive) Social - Matching",
    description: "A roommate matching platform that helps users find compatible living partners and reduce the cost and risk of shared housing.",
    featured: true,
    role: "Product Designer",
    timeline: "1 month 2 weeks",
    tags: ["Mobile App", "Web App (Responsive)", "Social", "Matching"],
    overview: "Vibed is a consumer-to-consumer and also B2C platform that helps expats, students, and workers find compatible roommates through intelligent matching, real-time chat, and video calls.\n\nThe platform combines social matching with housing by allowing users to discover people with similar lifestyles, connect, and share rent easily And also allows house and property owners to list their apartment for lease or rent.\n\nUsers can browse listings, match with potential roommates, communicate, and make housing decisions using secure payment and agreement features.\n\nIt also supports solo renting and allows landlords to manage listings, documents, and agreements safely within the platform.",
    problemGoal: "Finding affordable housing is difficult, but the bigger challenge is finding compatible roommates.\n\nMost platforms focus only on listings, leading to mismatched expectations, trust issues, and poor living experiences.\n\nThe goal was to design a platform that helps users find compatible roommates, build trust before commitment, and make confident shared housing decisions.",
    roleDetail: "Product Designer\n\nLed end-to-end UX, research, and interaction design.",
    researchInsights: [
      "Users are choosing people, not just spaces",
      "Compatibility reduces long-term conflict",
      "Early interaction builds trust before commitment"
    ],
    designExploration: "I explored ways to shift the experience from listing-first to compatibility-first.\n\nDifferent interaction patterns were tested to simplify how users evaluate potential roommates, reduce decision fatigue during discovery, and encourage early communication through familiar patterns.\n\nThe design focused on creating a flow that moves users from: discovery → connection → trust → commitment.",
    finalSolution: "A platform that combines social matching with housing, enabling users to discover, connect, and confidently choose roommates.",
    keyDecisions: [
      "Prioritized people over property in the user journey",
      "Used swipe-based interaction to speed up discovery",
      "Integrated chat and calls to validate compatibility early"
    ],
    outcomeReflection: "Formulated targeted UX optimization roadmaps and interactive user flows. Vibed EU gained 347+ new users within four months and saw a 62% increase in referrals.\n\nReduced uncertainty in roommate selection.\n\nImproved confidence before financial commitment.\n\nSimplified compatibility evaluation.",
    improveNext: [
      "Introduce compatibility scoring",
      "Add identity verification",
      "Improve post-match experience"
    ],
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.figma.com/design/qJylOFPEd7DjGWW15ZIqKb/Vibed-EU?node-id=0-1&t=Vje6hHj1CmL9XudX-1",
  },
  {
    slug: "paytal-fintech",
    title: "Paytal Fintech App",
    category: "Fintech",
    description: "A finance app designed to help users better understand spending and manage budgets with clarity.",
    featured: true,
    role: "Product Designer",
    timeline: "2 months",
    tags: ["Mobile App", "iOS", "Android", "Finance"],
    coverImage: "/assets/cover-paytal.png",
    overview: "Paytal is a fintech mobile application designed to simplify financial management for everyday users by enabling expense tracking, budgeting, and financial monitoring from a single dashboard.\n\nThe goal was to create a clean and structured interface that helps users understand their financial status easily while maintaining clarity and trust.\n\nThe project includes the design of 70+ mobile screens covering budgeting, financial overview, transaction tracking, and account management.",
    problemGoal: "Users often feel overwhelmed by financial data and struggle to track spending effectively.\n\nThe goal was to simplify financial visibility and support better decision-making.",
    roleDetail: "Product Designer responsible for the end to end design process including research, ideation, interface design, and prototyping.\n\nThe focus was on designing an experience that balances usability and clarity while presenting financial information in a structured and easy to understand format.",
    researchInsights: [
      "Users need clarity, not more data",
      "Complex dashboards reduce engagement",
      "Actionable insights drive behavior change"
    ],
    designExploration: "I explored different ways to present financial data without overwhelming users.\n\nThe focus was on structuring information for quick understanding, reducing cognitive load in dashboards, and making key insights immediately visible.\n\nMultiple layout directions were tested to balance data richness with simplicity.",
    finalSolution: "A simplified financial experience that helps users track, understand, and act on their spending.",
    keyDecisions: [
      "Prioritized clarity over feature density",
      "Used progressive disclosure",
      "Structured dashboard around user goals"
    ],
    outcomeReflection: "Improved financial clarity.\n\nReduced friction in budget tracking.\n\nEncouraged consistent usage.",
    improveNext: [
      "Add personalized insights",
      "Improve habit tracking",
      "Introduce smart recommendations"
    ],
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.behance.net/gallery/188406433/PAYTAL-FINTECH-APP",
  },
  {
    slug: "shooty-referral",
    title: "Shooty Referral System",
    category: "Growth & Engagement",
    description: "Designing a referral growth engine that transforms existing users into active advocates through transparent rewards, frictionless sharing, and measurable engagement.",
    featured: true,
    role: "Product Designer",
    timeline: "2 months",
    tags: ["Web App (Responsive)", "Growth", "Referral", "Gamification"],
    overview: "Shooty is a referral growth platform designed to help businesses acquire new users through trusted peer recommendations rather than relying solely on paid marketing.\n\nThe referral experience rewards existing users for inviting others while making participation simple, transparent, and motivating.\n\nMy work focused on reducing friction across the referral journey, increasing reward visibility, strengthening user trust, and designing a scalable experience that encourages continuous sharing and sustainable user acquisition.",
    problemGoal: "Problem\n\nMany referral systems fail because users do not clearly understand how rewards work, what actions are required, or how close they are to earning incentives. This creates unnecessary friction, low participation, and missed opportunities for organic growth.\n\nFrom a business perspective, the platform also needed a more sustainable acquisition strategy that could reduce dependence on paid marketing while increasing user engagement.\n\nGoal\n\nDesign a referral ecosystem that makes rewards immediately understandable, simplifies sharing, increases referral completion, and encourages repeat participation through a transparent and motivating user experience.",
    roleDetail: "Led the end to end product design process from defining referral journeys and user flows to designing high fidelity interfaces, interaction patterns, and reusable design components.\n\nCollaborated with stakeholders to align business growth objectives with user needs while creating a responsive referral experience focused on usability, trust, and scalability.",
    researchInsights: [
      "Users participate more when rewards are immediate and transparent.",
      "Reducing friction significantly increases referral completion.",
      "Visible progress motivates users to continue inviting others.",
      "Social proof builds confidence and encourages sharing.",
      "Clear feedback strengthens trust throughout the referral journey."
    ],
    successMetrics: [
      "Increase referral conversion rate",
      "Improve referral completion",
      "Increase user acquisition through referrals",
      "Reduce abandonment during the referral journey",
      "Increase repeat participation",
      "Improve reward redemption"
    ],
    designExploration: "I explored multiple referral flows, reward structures, and information hierarchies to identify the simplest path from invitation to reward redemption.\n\nSeveral interaction patterns and content layouts were tested to improve discoverability, reduce cognitive load, and reinforce user motivation throughout the referral experience.\n\nThe final design prioritizes reward visibility, effortless sharing, and continuous engagement while maintaining a clean, responsive interface.",
    finalSolution: "Designed a scalable referral platform that enables users to easily invite friends, monitor referral progress, and receive transparent rewards.\n\nThe experience combines clear incentives, simplified workflows, and trust building elements to support sustainable user acquisition while creating an engaging referral experience users want to repeat.",
    keyDecisions: [
      "Prioritized reward visibility before referral actions.",
      "Simplified sharing into the fewest possible user steps.",
      "Introduced progress tracking to reinforce motivation.",
      "Used testimonials and social proof to increase trust.",
      "Designed a responsive experience across devices."
    ],
    outcomeReflection: "Architected a high incentive referral experience that aligned user motivation with business growth objectives and support stronger organic user acquisition.",
    outcomeMetrics: [
      "Reduced friction throughout the referral journey.",
      "Improved reward visibility and user understanding.",
      "Increased engagement through transparent progress tracking.",
      "Created a scalable acquisition mechanism that supports long term organic growth."
    ],
    improveNext: [
      "Introduce milestone based rewards to encourage continued referrals.",
      "Personalize incentives based on user referral performance.",
      "Add analytics dashboards so users can track referral success.",
      "Experiment with A/B testing different reward structures.",
      "Introduce achievement badges and streak based engagement mechanics."
    ],
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    explorationCaptions: { "UX Highlight": "Referral Growth Flow" },
    viewFullIdeaUrl: "https://www.behance.net/gallery/201300989/Shooty-Referral-%28Mobile-View%29",
    viewFullIdeaLabel: "Explore Interactive Prototype",
  },
  {
    slug: "emozioni-edu",
    title: "Emozioni in Movimento",
    category: "SaaS & EdTech",
    description: "An educational platform connecting parents with tutors and learning programs.",
    featured: false,
    role: "Product Designer",
    timeline: "2 months",
    tags: ["Web App", "Dashboard", "Education"],
    overview: "Emozioni in Movimento is an Italian based educational platform that helps parents discover tutors and structured learning programs for children.\n\nThe project involved redesigning the platform to improve clarity, usability, and user trust.\n\nIt enables tutors to present their services while helping parents make informed learning decisions.",
    problemGoal: "Parents struggle to find trusted tutors and make confident decisions.\n\nThe goal was to simplify discovery and build trust.",
    roleDetail: "Product Designer responsible for redesigning the platform experience from research to final interface.\n\nWorked collaboratively to improve structure, simplify navigation, and design a more engaging and conversion-focused interface.\n\nA key challenge was working with mixed Italian and English content, which required translating and restructuring information to fully understand the product scope and design a clear user experience.",
    researchInsights: [
      "Trust drives decision-making",
      "Too many choices create anxiety",
      "Clear information reduces hesitation"
    ],
    designExploration: "I explored ways to simplify tutor discovery while strengthening trust.\n\nThe focus was on structuring information for easy comparison, highlighting trust signals, and reducing friction in decision-making.\n\nDifferent layouts were tested to improve clarity and confidence.",
    finalSolution: "A structured platform that helps parents easily find and evaluate tutors.",
    keyDecisions: [
      "Prioritized trust elements",
      "Simplified navigation",
      "Focused on clarity"
    ],
    outcomeReflection: "Spearheaded and scaled a complex multi-sided educational ecosystem across Italy, driving digital engagement for a diverse network of 1.6k+ users (active teachers, parents, and students).\n\nReduced decision anxiety.\n\nImproved clarity.\n\nIncreased confidence.",
    improveNext: [
      "Add reviews and ratings",
      "Improve personalization",
      "Introduce progress tracking"
    ],
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.figma.com/design/LkvWKFJe873ZPgDvl02JVr/Project-Emozioni-in-movimento?node-id=0-1&t=uoKD0X1TJd7zVLiU-1",
  },
  {
    slug: "dijos-ordering",
    title: "Dijos Marketplace Platform",
    category: "Marketplace • Commerce • Services • Logistics • Payments",
    description: "A multi-service marketplace that connects people with restaurants, local businesses, skilled professionals, and verified delivery partners through one unified platform.",
    featured: false,
    role: "Product Designer",
    timeline: "6 months",
    tags: ["Mobile and Website", "Marketplace", "E-commerce", "Payment"],
    overview: "Dijos is a multi-service marketplace designed to simplify how people discover, book, and pay for everyday services. Instead of relying on separate apps for food ordering, local shopping, professional services, and deliveries, users can access everything from one connected platform.\n\nThe ecosystem brings together customers, businesses, service professionals, and verified delivery partners, making it easier to complete everyday tasks while creating new opportunities for merchants and service providers to reach more customers.",
    problemGoal: "People often switch between different apps to order food, hire professionals, request deliveries, or communicate with businesses. This fragmented experience creates unnecessary friction, slows decision making, and reduces trust throughout the customer journey.\n\nThe goal was to design a unified marketplace where users could easily discover services, place orders, book trusted professionals, communicate with providers, and track deliveries through one simple, intuitive experience.",
    roleDetail: "Product Designer\n\nI led the product experience from research through interface design, working across multiple user journeys within the marketplace ecosystem.\n\nMy responsibilities included:\n\nUser research and product strategy\n\nInformation architecture\n\nCustomer experience design\n\nMarketplace discovery and navigation\n\nService booking flows\n\nRestaurant ordering experience\n\nRider onboarding and verification\n\nIn-app messaging and calling\n\nDesign system\n\nInteractive prototyping",
    researchInsights: [
      "People preferred completing everyday tasks from one trusted platform rather than managing multiple apps.",
      "Clear categories and search reduced the effort required to discover businesses and services.",
      "Trust signals became increasingly important when booking professionals or delivery partners.",
      "Direct communication between customers and providers improved confidence throughout the experience.",
      "A simplified interface helped users make faster decisions without feeling overwhelmed."
    ],
    designExploration: "The design process focused on creating one consistent experience across several different services without making the platform feel complex.\n\nMultiple navigation patterns, category structures, booking flows, and ordering experiences were explored to ensure users could easily move between food ordering, local businesses, professional services, and delivery requests while maintaining a familiar experience throughout the product.",
    finalSolution: "Dijos evolved into a unified commerce and services platform where users can discover businesses, order food, hire professionals, request deliveries, communicate with providers, and complete secure payments without leaving the ecosystem.\n\nThe experience was designed to reduce friction while supporting multiple user types within one scalable marketplace.",
    keyDecisions: [
      "Unified multiple everyday services into one connected platform.",
      "Simplified navigation through clear information architecture.",
      "Designed separate but connected experiences for customers, businesses, professionals, and delivery partners.",
      "Reduced unnecessary steps across ordering and booking journeys.",
      "Introduced communication tools to improve transparency and trust.",
      "Built reusable components to support future platform growth."
    ],
    outcomeReflection: "The project demonstrated how multiple services could coexist within one consistent product experience without increasing complexity for users.\n\nThe marketplace structure improved service discovery, simplified customer journeys, and created clear onboarding pathways for verified delivery partners and service providers.\n\nThe product also introduced smoother interactions and richer micro interactions that contributed to 311+ additional customer engagements and qualified rider applications, supporting both customer acquisition and marketplace growth.",
    improveNext: [
      "Personalize recommendations based on user behavior and location.",
      "Introduce smarter search with filters across businesses and services.",
      "Add real time order, booking, and delivery updates.",
      "Expand trust through ratings, reviews, and provider verification.",
      "Introduce loyalty rewards and repeat purchase experiences.",
      "Build AI assisted service recommendations to help users discover the most relevant businesses and professionals."
    ],
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.figma.com/design/UJyRsplaFH83WEvMbrkEZB/Dijos-E-commerce-Mobile-app?node-id=3-7&t=r4k35yRaK1QuLwvi-1",
    viewFullIdeaLabel: "View Full Design Story →",
  }
];

export interface AdditionalWork {
  slug: string;
  title: string;
  category: string;
  description: string;
  liveUrl?: string;
}

export const additionalWork: AdditionalWork[] = [
  {
    slug: "motobills",
    title: "Motobills",
    category: "Fintech & Utility",
    description: "A bill management and payment tracking application that helps users stay on top of recurring expenses.",
    liveUrl: "https://www.motobills.com/"
  },
  {
    slug: "closer-fitness",
    title: "Closer.Fitness",
    category: "Fitness & Wellness",
    description: "A fitness website designed to help people explore fitness offerings and take the next step toward their fitness goals.",
    liveUrl: "https://closer.fitness/"
  },
  {
    slug: "ywb-halal",
    title: "YWB Halal Certified",
    category: "Food & Restaurants",
    description: "A certification and discovery platform helping consumers find verified halal products and restaurants.",
    liveUrl: "https://www.youwantbeef.co.uk/"
  },
  {
    slug: "yelen-live",
    title: "Yelen",
    category: "Mobile Product",
    description: "A live community platform connecting underserved populations with essential services and support networks.",
    liveUrl: "https://taap.it/yelen"
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured);
}

export function getAllProjects(): Project[] {
  return projects;
}
