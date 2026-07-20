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
    outcomeReflection: "Formulated targeted UX optimization roadmaps and interactive user flows, driving 647+ organic new user acquisitions within a concentrated 16-month launch lifecycle.\n\nReduced uncertainty in roommate selection.\n\nImproved confidence before financial commitment.\n\nSimplified compatibility evaluation.",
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
    outcomeReflection: "Boosted corporate digital revenue by 32% by driving the comprehensive UX/UI overhaul of the Product, central internal web systems, corporate assets, and core mobile applications.\n\nImproved financial clarity.\n\nReduced friction in budget tracking.\n\nEncouraged consistent usage.",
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
    description: "A referral system designed to drive growth through simple and engaging reward-based sharing.",
    featured: true,
    role: "Product Designer",
    timeline: "2 months",
    tags: ["Web App (Responsive)", "Gamification", "Growth", "Referral"],
    overview: "Shooty is a referral-based platform that allows users to invite others and earn rewards through a simple sharing system.\n\nThe project focused on improving how users understand and participate in the referral process.\n\nIt highlights rewards, testimonials, and key information to encourage engagement and trust.",
    problemGoal: "Users often ignore referral systems due to complexity or unclear rewards.\n\nThe goal was to design a system that is easy, motivating, and effective.",
    roleDetail: "Product Designer responsible for designing the referral experience and overall website structure.\n\nWorked collaboratively to create a clear user flow, improve content structure, and design both light and dark mode interfaces for better usability.",
    researchInsights: [
      "Clear rewards increase participation",
      "Simplicity drives engagement",
      "Progress visibility motivates completion"
    ],
    designExploration: "I explored multiple ways to present the referral process clearly and encourage action.\n\nThe focus was on simplifying how the system is understood, making rewards visible and attractive, and guiding users through each step without confusion.\n\nDifferent layout structures were tested to improve clarity and engagement.",
    finalSolution: "A streamlined referral experience that encourages users to share and earn rewards effortlessly.",
    keyDecisions: [
      "Reduced friction in sharing actions",
      "Highlighted rewards upfront",
      "Structured flow for completion"
    ],
    outcomeReflection: "Architected a high-incentive, viral referral experience that dramatically heightened user participation and social sharing behavior, yielding a 62% increase in referral conversions.\n\nIncreased participation likelihood.\n\nReduced confusion.\n\nImproved engagement.",
    improveNext: [
      "Add gamification",
      "Introduce milestones",
      "Improve feedback system"
    ],
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.behance.net/gallery/201300989/Shooty-Referral-%28Mobile-View%29",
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
    title: "Dijos Menu & Ordering App",
    category: "E-commerce",
    description: "A digital menu designed to help users browse and order food quickly.",
    featured: false,
    role: "Product Designer",
    timeline: "6 months",
    tags: ["Mobile and Website", "Marketplace", "E-commerce", "Payment"],
    overview: "Dijos is a food ordering and delivery platform that connects users with local restaurants and allows riders to complete delivery tasks within the same ecosystem.\n\nThe project focused on designing a simple system that supports ordering, delivery tracking, and rider onboarding in one unified experience.\n\nIt combines customer ordering and delivery management into a single platform.",
    problemGoal: "Users struggle with cluttered menus and slow decision-making.\n\nThe goal was to improve speed and clarity in browsing and ordering, with time to also quickly suggests healthier options and ideas to go for.",
    roleDetail: "Product Designer (Subtle & Collaborative idea) responsible for designing the overall product experience from research to final UI.\n\nWorked to structure both user and rider flows, focusing on simplicity, clarity, and smooth interaction across the platform.",
    researchInsights: [
      "Users want fast decisions",
      "Too many options create friction",
      "Clear hierarchy improves speed"
    ],
    designExploration: "I explored ways to simplify menu navigation and reduce decision time.\n\nThe focus was on structuring categories clearly, highlighting key items, and improving visual hierarchy for quick scanning.\n\nDifferent layouts were tested to optimize speed and usability.",
    finalSolution: "A clean menu experience that enables faster browsing and ordering.",
    keyDecisions: [
      "Prioritized speed over complexity",
      "Reduced unnecessary interactions",
      "Designed for quick scanning"
    ],
    outcomeReflection: "Created immersive digital asset transitions, and micro-interactions that unlocked 311+ additional high-value customer engagements and qualified business leads (riders).\n\nReduced decision time.\n\nImproved ordering efficiency.\n\nSmoother user experience.",
    improveNext: [
      "Add personalization",
      "Introduce recommendations",
      "Improve repeat ordering"
    ],
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.figma.com/design/UJyRsplaFH83WEvMbrkEZB/Dijos-E-commerce-Mobile-app?node-id=3-7&t=r4k35yRaK1QuLwvi-1",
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
    slug: "parkt",
    title: "ParkT App",
    category: "PropTech & Transportation",
    description: "A smart parking solution that helps drivers find, reserve, and pay for parking spots in urban areas.",
    liveUrl: "https://parkt.app/"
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
