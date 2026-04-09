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
  viewFullIdeaUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "paytal-fintech",
    title: "Paytal Fintech App",
    category: "Fintech",
    description: "A modern mobile finance application that helps users manage spending, track budgets, and monitor financial activity through a clean and intuitive mobile experience.",
    featured: true,
    role: "Product Designer",
    timeline: "2 months",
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
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.behance.net/gallery/188406433/PAYTAL-FINTECH-APP",
  },
  {
    slug: "dijos-ordering",
    title: "Dijos Menu & Ordering App",
    category: "E-commerce",
    description: "A mobile marketplace app that allows users to order food easily while enabling riders to accept deliveries and earn through a simple and connected system.",
    featured: true,
    role: "Product Designer",
    timeline: "6 months",
    tags: ["Mobile and Website", "Marketplace", "E-commerce", "Payment"],
    overview: "Dijos is a food ordering and delivery mobile application that connects users with local food vendors and restaurants.\n\nThe platform also allows individuals to register as riders, accept delivery requests, and earn directly within the app.\n\nThe goal of the project was to design a simple and structured experience that supports both customers and riders while keeping ordering, tracking, and payments easy to use.\n\nThe project includes multiple features such as food ordering, delivery tracking, wallet payments, rider onboarding, and admin management.",
    problemGoal: "Most food delivery apps focus mainly on customers and do not properly support riders, which leads to delays, poor coordination, and a weak delivery experience.\n\nUsers also face issues with complicated ordering steps and lack of clear tracking during deliveries.\n\nThe goal of Dijos was to create a balanced platform that improves both the ordering experience for users and the workflow for riders while keeping everything simple and easy to understand.",
    roleDetail: "Product Designer (Subtle/Collaborative idea) responsible for designing the overall product experience from research to final UI.\n\nWorked collaboratively to structure both user and rider flows, focusing on simplicity, clarity, and smooth interaction across the platform.",
    researchInsights: [
      "Users want a fast and simple way to order food without too many steps.",
      "Clear tracking and updates improve trust during delivery.",
      "Riders need a simple onboarding process and clear earnings visibility.",
      "Flexible payment options like wallet, transfer, and card are important for users."
    ],
    designExploration: "The design process focused on creating a simple flow for both ordering food and managing deliveries.\n\nDifferent layout ideas were explored to balance multiple features like menu browsing, cart, payments, and tracking without overwhelming the user.\n\nThe goal was to keep the experience clean while supporting both customers and riders in one system.",
    finalSolution: "The final design provides a simple and connected platform where users can order food, track deliveries, and manage payments easily.\n\nRiders can accept orders, track deliveries, and monitor their earnings within a clear and structured interface.\n\nThe system supports both users and riders without making the experience complex.",
    keyDecisions: [
      "Simplified ordering flow to reduce steps and improve speed.",
      "Designed a system that supports both users and riders in one platform.",
      "Used clear tracking to improve delivery transparency.",
      "Integrated wallet and multiple payment options for flexibility.",
      "Maintained a clean interface to keep the experience easy to use."
    ],
    outcomeReflection: "The Dijos project shows how a well-structured product can improve both customer and rider experiences in a delivery system.\n\nBy focusing on simplicity and balance, the platform becomes easier to use and more effective.\n\nKey learning: designing for multiple users in one system requires clarity, structure, and simplicity to work well.",
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.figma.com/design/UJyRsplaFH83WEvMbrkEZB/Dijos-E-commerce-Mobile-app?node-id=3-7&t=r4k35yRaK1QuLwvi-1",
  },
  {
    slug: "emozioni-edu",
    title: "Emozioni in Movimento",
    category: "SaaS & EdTech",
    description: "A modern educational platform that connects parents with tutors and learning programs for children through a structured and engaging digital experience.",
    featured: true,
    role: "Product Designer",
    timeline: "2 months",
    tags: ["Web App", "Dashboard", "Education"],
    overview: "Emozioni in Movimento is an educational platform designed to help parents find trusted tutors and structured learning programs for their children.\n\nThe project focused on redesigning the existing website to improve clarity, user experience, and conversion.\n\nThe platform allows teachers and tutors to showcase their services while enabling parents to discover, connect, and enroll their children in learning activities.\n\nThis project was designed for an Italian client in 2023.",
    problemGoal: "The existing platform lacked structure, clarity, and engagement, making it difficult for users to understand services and take action.\n\nParents struggled to navigate the platform and complete sign-ups, which affected overall conversion and growth.\n\nThe goal was to redesign the platform to improve usability, increase trust, and create a more engaging experience that drives user conversion.",
    roleDetail: "Product Designer responsible for redesigning the platform experience from research to final interface.\n\nWorked collaboratively to improve structure, simplify navigation, and design a more engaging and conversion-focused interface.\n\nA key challenge was working with mixed Italian and English content, which required translating and restructuring information to fully understand the product scope and design a clear user experience.",
    researchInsights: [
      "Users need clear information before trusting educational platforms.",
      "Parents prefer simple navigation and quick access to services.",
      "Visual structure and content clarity improve engagement and conversion.",
      "Trust indicators are important when choosing tutors for children."
    ],
    designExploration: "The design process focused on restructuring the website layout to improve clarity and flow.\n\nDifferent layout approaches were explored for the homepage, service sections, and call-to-action areas to guide users toward sign-up.\n\nThe goal was to create a clean and engaging interface that communicates value quickly and encourages action.",
    finalSolution: "The final design introduces a clean and structured platform that clearly presents services, builds trust, and guides users toward conversion.\n\nImproved layout, visual hierarchy, and clear call-to-action sections make it easier for parents to explore and enroll in programs.\n\nThe platform supports both tutors and parents while maintaining a simple and engaging experience.",
    keyDecisions: [
      "Simplified the website structure to improve navigation and clarity.",
      "Focused on strong call-to-action sections to increase conversions.",
      "Used clean layouts to improve readability and user engagement.",
      "Designed trust-focused sections to support decision making."
    ],
    outcomeReflection: "The redesign led to a significant improvement in user engagement and platform growth.\n\nUser base increased from 12,355 to over 76,000 users within 1.5 years.\n\nThe project demonstrates how improving structure, clarity, and user experience can directly impact conversion and growth.\n\nKey learning: clear communication and simple design decisions can significantly improve user trust and platform performance.",
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.figma.com/design/LkvWKFJe873ZPgDvl02JVr/Project-Emozioni-in-movimento?node-id=0-1&t=uoKD0X1TJd7zVLiU-1",
  },
  {
    slug: "shooty-referral",
    title: "Shooty Referral System",
    category: "Growth & Engagement",
    description: "A referral-based platform that allows users to invite others and earn rewards through a simple sharing system.",
    featured: false,
    role: "Product Designer",
    timeline: "2 months",
    tags: ["Web App (Responsive)", "Gamification", "Growth", "Referral"],
    overview: "Shooty is a referral-based platform that allows users to invite others and earn rewards through a simple sharing system.\n\nBoth the referrer and the referred user receive 5GB of free storage upon successful registration.\n\nThe project focused on designing a responsive website that clearly communicates the referral process, builds trust, and encourages users to participate.\n\nThe platform includes sections such as testimonials, partners, achievements, milestones, and key product information.",
    problemGoal: "Many referral systems are confusing or do not clearly explain how users benefit, leading to low participation and drop-offs.\n\nUsers often do not trust referral platforms or understand how rewards are earned.\n\nThe goal was to design a simple and transparent referral experience that clearly explains the process, builds trust, and encourages users to invite others.",
    roleDetail: "Product Designer responsible for designing the referral experience and overall website structure.\n\nWorked collaboratively to create a clear user flow, improve content structure, and design both light and dark mode interfaces for better usability.",
    researchInsights: [
      "Users are more likely to refer others when the reward is clear and easy to understand.",
      "Simple steps increase participation in referral programs.",
      "Trust elements like testimonials and partners improve credibility.",
      "Visual clarity helps users quickly understand how the system works."
    ],
    designExploration: "The design focused on simplifying how the referral system is presented to users.\n\nDifferent layout structures were explored to clearly explain the process, highlight rewards, and guide users toward sharing their referral code.\n\nThe goal was to make the experience straightforward, engaging, and easy to follow.",
    finalSolution: "The final design introduces a clear and engaging referral platform that explains the process in simple steps.\n\nUsers can easily understand how to invite others, track rewards, and benefit from the system.\n\nThe responsive design with light and dark mode ensures accessibility across devices while maintaining a clean and modern interface.",
    keyDecisions: [
      "Simplified the referral process into clear and easy steps.",
      "Highlighted rewards early to motivate user participation.",
      "Added trust elements like testimonials and partners.",
      "Designed for both light and dark mode for better usability.",
      "Maintained a clean layout to improve clarity and engagement."
    ],
    outcomeReflection: "The Shooty project shows how simplifying a referral system can improve user understanding and engagement.\n\nBy focusing on clarity, motivation, and trust, the platform creates a more effective growth experience.\n\nKey learning: users are more likely to engage with referral systems when the value is clear and the process is simple.",
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.behance.net/gallery/201300989/Shooty-Referral-%28Mobile-View%29",
  },
  {
    slug: "vibed-eu",
    title: "Vibed EU",
    category: "Mobile App - Web App (Responsive) Social - Matching",
    description: "A roommate matching and social platform enabling users to find compatible living partners through smart matching, calls, and chats.",
    featured: false,
    role: "Product Designer",
    timeline: "1 month 2 weeks",
    tags: ["Mobile App", "Web App (Responsive)", "Social", "Matching"],
    overview: "Vibed is a consumer-to-consumer platform designed to help expats, students, and workers find compatible roommates through intelligent matching algorithms, real time chat, and video calls, making the roommate search less stressful and more human.\n\nThe app combines social matching with housing by allowing users to discover people with similar lifestyles, connect, and split rent easily.\n\nUsers can browse listings, match with potential roommates, chat, shared apartments and agree on housing decisions while using secure payment and agreement features.\n\nThe platform also supports solo renting and allows landlords to upload documents and manage agreements safely.",
    problemGoal: "Finding affordable housing is difficult, especially for users who cannot afford to pay full rent alone.\n\nMost rental platforms only focus on listings and do not help users find the right people to live with, leading to mismatched expectations and trust issues.\n\nThe goal of Vibed was to design a simple and secure platform that helps users find compatible roommates, explore shared housing, and manage rental decisions with confidence.",
    roleDetail: "Product Designer responsible for the end to end design process including research, ideation, interface design, and prototyping.\n\nWorked collaboratively to design matching flows, onboarding, and rental interactions while keeping the experience simple, clear, and secure.",
    researchInsights: [
      "Users struggle to find trustworthy roommates online.",
      "Compatibility and shared lifestyle are key when choosing who to live with.",
      "Trust and safety features increase confidence in shared housing.",
      "Users prefer simple, familiar interactions similar to social apps."
    ],
    designExploration: "The design process focused on combining social matching with property search in a simple and intuitive way.\n\nDifferent layout concepts were explored for swipe matching, profile setup, and listing discovery to reduce friction and improve usability.\n\nThe goal was to create a platform that feels familiar while solving a real housing problem.",
    finalSolution: "The final design introduces a platform where users can easily find roommates, explore listings, and manage shared housing.\n\nSwipe-based matching helps users connect with compatible people, while chat and agreement features support decision making.\n\nSecure payment and document handling ensure safety throughout the rental process.",
    keyDecisions: [
      "Used swipe-based matching to simplify roommate discovery.",
      "Focused on profile verification to improve trust and safety.",
      "Combined social interaction with rental listings in one system.",
      "Designed simple onboarding to capture preferences quickly.",
      "Maintained a clean and structured interface across web and mobile."
    ],
    outcomeReflection: "The Vibed project shows how combining social matching with housing can solve both affordability and trust challenges.\n\nBy focusing on compatibility and simplicity, the platform creates a better shared living experience.\n\nKey learning: using familiar social patterns can make complex real world problems easier to solve and understand.",
    explorationLabels: ["UX Highlight", "Design System", "Some UI Screens"],
    viewFullIdeaUrl: "https://www.figma.com/design/qJylOFPEd7DjGWW15ZIqKb/Vibed-EU?node-id=0-1&t=Vje6hHj1CmL9XudX-1",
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
