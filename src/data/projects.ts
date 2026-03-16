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
  explorationLabels?: string[];
}

export const projects: Project[] = [
  {
    slug: "paytal-fintech",
    title: "Paytal Fintech App",
    category: "Fintech",
    description: "A modern mobile finance application that helps users manage spending, track budgets, and monitor financial activity through a clean and intuitive mobile experience.",
    featured: true,
    role: "Product Designer",
    timeline: "5 months",
    tags: ["Mobile App", "iOS", "Android", "Finance"],
    coverImage: "/assets/cover-paytal.png",
    overview: "Paytal is a fintech mobile application designed to simplify financial management for everyday users. The platform allows users to track expenses, manage budgets, and monitor their financial activity from a single dashboard.\n\nThe goal of the project was to create a clean and structured mobile interface that helps users easily understand their financial status while maintaining trust and clarity throughout the experience.\n\nThe project included the design of 70+ mobile screens covering budgeting, financial overview, transaction tracking, and account management.",
    problemGoal: "Many finance applications overwhelm users with complex dashboards and scattered financial information. This makes it difficult for users to understand their spending patterns or manage their finances effectively.\n\nThe goal of Paytal was to design a simplified financial management experience where users can easily monitor their balance, track expenses, and manage budgets without confusion or unnecessary steps.",
    roleDetail: "Product Designer responsible for the end to end design process including research, ideation, interface design, and prototyping.\n\nThe focus was on designing an experience that balances usability and clarity while presenting financial information in a structured and easy to understand format.",
    researchInsights: [
      "Users often struggle to quickly understand their financial status because dashboards contain too much information.",
      "Users prefer simple interfaces that allow them to see their balance, recent transactions, and financial activity at a glance.",
      "Trust and clarity are critical when interacting with financial tools, meaning visual hierarchy and structured information play an important role in user experience."
    ],
    designExploration: "The design process began by exploring different ways to structure financial information within the application.\n\nSeveral layout concepts were tested to determine the most effective way to present balances, transactions, and budgeting tools while maintaining clarity and usability.\n\nThe goal was to design a financial interface that communicates important information clearly while reducing cognitive overload for users.",
    finalSolution: "The final design introduces a structured financial dashboard that allows users to easily monitor their financial activity and manage budgets.\n\nThe interface highlights key information such as account balances, spending activity, and transaction history while maintaining a clean and minimal layout.\n\nClear navigation patterns allow users to move between budgeting tools and transaction records quickly while maintaining context.",
    keyDecisions: [
      "Focused on simplifying the financial dashboard to highlight the most important financial information.",
      "Used clear visual hierarchy to organize balances, transactions, and financial insights.",
      "Designed navigation patterns that reduce the number of steps required to access important features.",
      "Maintained a clean and minimal interface so financial data remains easy to read and understand."
    ],
    outcomeReflection: "The Paytal project demonstrates how thoughtful product design can transform complex financial tools into a simple and accessible experience.\n\nBy focusing on clarity and structured information design, the interface helps users better understand their financial activity and maintain awareness of their spending habits.\n\nKey learning: simplifying financial data and presenting it clearly significantly improves how users interact with digital finance platforms.",
    explorationLabels: ["Flows", "Design System", "UI Screens"],
  },
  {
    slug: "ecobank-ecommerce",
    title: "EcoBank E-commerce Platform",
    category: "E-commerce",
    description: "A comprehensive e-commerce platform connecting local vendors with customers, featuring integrated payment solutions.",
    featured: true,
    role: "Product Designer",
    timeline: "8 months",
    tags: ["Web App", "Marketplace", "Payments"],
    overview: "EcoBank is an e-commerce platform designed to empower local vendors by providing them with a digital storefront and integrated payment processing, making online selling accessible and profitable.",
    problemGoal: "Local vendors lacked affordable, easy to use e-commerce tools. Customers wanted a trustworthy local marketplace. The goal was to bridge this gap with a platform that serves both sides effectively.",
    roleDetail: "Product Designer — led the UX/UI design for the customer facing marketplace and vendor dashboard, working with a cross-functional team of 8.",
    researchInsights: [
      "Vendors spent an average of 3 hours daily managing orders across multiple channels",
      "Customers abandoned carts 60% of the time due to unclear shipping information",
      "Mobile first design was critical as 85% of users accessed via smartphones",
      "Trust badges and verified seller indicators significantly increased purchase intent"
    ],
    designExploration: "Created user journey maps for both vendors and customers. Designed and tested 4 variations of the product listing page. Iterated on the checkout flow through 3 rounds of usability testing with 20 participants.",
    finalSolution: "A dual interface platform with an intuitive vendor dashboard for inventory and order management, paired with a clean, mobile optimized marketplace featuring smart search, transparent pricing, and streamlined checkout.",
    keyDecisions: [
      "Designed separate but connected experiences for vendors and customers",
      "Implemented real time order tracking to build buyer confidence",
      "Used a card based layout for easy scanning on mobile devices",
      "Integrated multiple local payment methods beyond credit cards"
    ],
    outcomeReflection: "Platform onboarded 150+ vendors in the first month. Customer satisfaction scores averaged 4.6/5. The integrated approach reduced vendor order management time by 60%. Reflection: designing for two distinct user groups requires constant balancing of competing needs."
  },
  {
    slug: "lms-admin",
    title: "LMS Admin Portal & Course Cloning",
    category: "SaaS & EdTech",
    description: "An admin portal for learning management with a powerful course cloning feature to streamline content creation.",
    featured: true,
    role: "Product Designer",
    timeline: "5 months",
    tags: ["Web App", "Dashboard", "Education"],
    overview: "The LMS Admin Portal provides educational administrators with powerful tools to manage courses, students, and content. The course cloning feature allows rapid creation of new courses from existing templates.",
    problemGoal: "Administrators spent excessive time recreating similar courses from scratch. The goal was to design a cloning feature that preserved course structure while allowing easy customization, reducing course creation time by 70%.",
    roleDetail: "Product Designer — responsible for the admin portal UX and the course cloning feature, collaborating with education specialists and developers.",
    researchInsights: [
      "Admins created an average of 15 similar courses per semester",
      "Manual course creation took 4 to 6 hours per course",
      "Most courses shared 60 to 80% of their structure with existing ones",
      "Bulk editing capabilities were the most requested admin feature"
    ],
    designExploration: "Mapped the complete course creation workflow and identified redundancies. Explored template based, drag and drop, and wizard based cloning approaches. Tested prototypes with 8 administrators across 3 institutions.",
    finalSolution: "A smart cloning system that allows admins to duplicate courses with granular control over which elements to copy. Includes a visual diff view for comparing original and cloned courses, and batch editing for simultaneous updates across cloned courses.",
    keyDecisions: [
      "Provided granular cloning controls rather than all or nothing duplication",
      "Added a visual diff tool for comparing course versions",
      "Implemented batch operations for efficiency at scale",
      "Designed clear status indicators for cloned vs original content"
    ],
    outcomeReflection: "Course creation time reduced by 75%, exceeding the initial goal. Admin satisfaction scores increased from 3.2 to 4.7 out of 5. The cloning feature became the most used admin function within 2 months of launch."
  },
  {
    slug: "shooty-referral",
    title: "Shooty Referral System",
    category: "Growth & Engagement",
    description: "A gamified referral system designed to drive organic user acquisition and reward loyal customers.",
    featured: false,
    role: "Product Designer",
    timeline: "4 months",
    tags: ["Mobile App", "Gamification", "Growth"],
    overview: "Shooty's referral system was designed to transform existing users into brand advocates through a gamified reward structure that makes sharing feel rewarding and fun.",
    problemGoal: "The platform had strong retention but low organic growth. The goal was to design a referral system that felt natural within the user experience and motivated sharing without being intrusive.",
    roleDetail: "Product Designer — owned the complete referral flow design, from initial concept through A/B testing and optimization.",
    researchInsights: [
      "Users were willing to refer but found existing share mechanisms too complex",
      "Tiered rewards performed better than flat rate incentives in competitor analysis",
      "Social proof (showing how many friends joined) increased referral completion by 25%",
      "Users preferred in app sharing over external link copying"
    ],
    designExploration: "Explored 5 different referral flow concepts from simple share buttons to full gamified dashboards. Wireframed and prototyped 3 finalists. Conducted A/B tests on reward visualization approaches.",
    finalSolution: "A milestone based referral dashboard integrated into the main app experience. Users can track referrals, see rewards progress, and share via multiple channels with pre crafted messages. Visual celebrations mark each milestone.",
    keyDecisions: [
      "Integrated referral prompts at natural user journey touchpoints",
      "Designed visual progress indicators to encourage continued sharing",
      "Created personalized referral messages to increase conversion",
      "Built in social proof elements showing community participation"
    ],
    outcomeReflection: "Referral driven signups increased by 180% in 3 months. The average user referred 2.3 friends compared to 0.4 before. Key insight: making progress visible and celebrating small wins drives sustained engagement better than large one time rewards."
  },
  {
    slug: "vibed-eu",
    title: "Vibed EU",
    category: "SocialTech",
    description: "A roommate matching and social platform enabling users to find compatible living partners through smart matching, calls, and chats.",
    featured: false,
    role: "Product Designer",
    timeline: "5 months",
    tags: ["Mobile App", "Social", "Matching"],
    overview: "Vibed EU is a social platform designed to help people find compatible roommates through intelligent matching algorithms, real time chat, and video calls, making the roommate search less stressful and more human.",
    problemGoal: "Finding a compatible roommate is stressful and often relies on shallow listings. The goal was to design a platform that goes beyond basic filters to match people based on lifestyle compatibility and communication preferences.",
    roleDetail: "Product Designer — responsible for the end to end design of the matching flow, chat experience, and call interface.",
    researchInsights: [
      "72% of users said previous roommate platforms lacked personality based matching",
      "Video calls before committing to a roommate reduced conflict rates by 45%",
      "Users valued lifestyle compatibility (sleep schedule, cleanliness) over location alone",
      "In app messaging with icebreaker prompts increased first message rates by 60%"
    ],
    designExploration: "Explored swipe based, questionnaire based, and profile browsing matching models. Tested 3 onboarding variations with 15 participants. Iterated on the chat interface to balance casual conversation with structured roommate compatibility questions.",
    finalSolution: "A compatibility first matching system with detailed lifestyle profiles, smart match scores, in app messaging with icebreakers, and integrated video calls. The design prioritizes trust building before commitment.",
    keyDecisions: [
      "Chose compatibility scoring over simple swiping for deeper matches",
      "Integrated video calls directly into the matching flow",
      "Designed icebreaker prompts to reduce first message anxiety",
      "Built verification badges to increase trust between potential roommates"
    ],
    outcomeReflection: "Match acceptance rate reached 68% compared to industry average of 30%. User satisfaction with roommate compatibility scored 4.5/5. Key learning: social products succeed when they reduce friction in vulnerable interactions."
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
