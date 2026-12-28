import type { Metric } from "./metrics";

/** Deeper storytelling for each case study. Add a new slug here for new projects. */
export interface CaseDetail {
  tldr: { product: string; project: string; role: string; problem: string; outcome: string };
  context: string[];
  discovery: string;
  decisionNotes: string[];
  reflection: string;
  metrics?: Metric[];
}

export const caseDetails: Record<string, CaseDetail> = {
  "vibed-eu": {
    tldr: {
      product: "A roommate matching platform for expats, students and workers, with chat, video calls and property listings.",
      project: "Moving shared housing from a listing-first experience to a compatibility-first one.",
      role: "Product Designer, leading UX, research and interaction design end to end.",
      problem: "Finding a room is hard; finding someone you can actually live with is harder.",
      outcome: "347+ new users within four months and a 62% increase in referrals.",
    },
    context: [
      "Someone moving for study or work often has to commit money and months of their life to a person they have barely met. A listing shows the room, but says very little about how the other person lives.",
      "That matters on both sides. A mismatch can mean conflict or an early move for the tenant, and lost trust for a platform that depends on people feeling safe enough to commit.",
    ],
    discovery: "The starting point was the journey itself: what a person needs to know, and in what order, before they are willing to share a home with a stranger.",
    decisionNotes: [
      "Leading with the person puts lifestyle fit in view before price and photos, which is where long-term conflict usually starts.",
      "A familiar swipe pattern lowers the effort of a first pass, so people can consider more matches without fatigue.",
      "Chat and calls let people test compatibility before money or an agreement is involved.",
    ],
    reflection: "This project reinforced that in shared living, trust is the product. Listings get people in, but the confidence to commit comes from what happens between the match and the agreement.",
  },
  "paytal-fintech": {
    tldr: {
      product: "A personal finance app for expense tracking, budgeting and monitoring from one dashboard.",
      project: "A clear, structured mobile experience across 70+ screens.",
      role: "Product Designer, covering research, ideation, interface design and prototyping.",
      problem: "Financial data overwhelms people, so they stop tracking their spending.",
      outcome: "A simpler way to see, understand and act on spending.",
    },
    context: [
      "Money apps often answer every question at once. Balances, categories, charts and history compete for attention, and the one thing a person wanted to know gets lost.",
      "When checking your finances feels like work, you check less often, and budgeting quietly stops. Clarity was therefore a retention concern as much as a visual one.",
    ],
    discovery: "The work centred on the information itself: what someone needs at a glance, what can wait one tap, and how the dashboard can follow their goals rather than the database.",
    decisionNotes: [
      "Fewer competing elements make the current financial position readable at a glance.",
      "Progressive disclosure keeps detail available without making everyone read it first.",
      "Organising around goals turns numbers into something a person can act on.",
    ],
    reflection: "Designing for money taught me that removing information is a design decision too. What a screen leaves for later shapes how much people trust what it shows first.",
  },
  "shooty-referral": {
    tldr: {
      product: "A referral growth platform that rewards users for bringing in people they know.",
      project: "A referral journey that is easy to understand, share and follow.",
      role: "Product Designer, from journeys and flows to high-fidelity UI and reusable components.",
      problem: "People don't take part when rewards and progress are unclear.",
      outcome: "A scalable referral experience with visible rewards and progress.",
    },
    context: [
      "A referral asks a user to spend their own reputation. If they cannot tell what they will get, what their friend has to do, or how far along they are, the safest choice is not to share.",
      "For the business, that meant leaving a trusted acquisition channel unused and leaning on paid marketing instead.",
    ],
    discovery: "I mapped the path from invitation to reward redemption and looked for every point where a user had to guess what happens next.",
    decisionNotes: [
      "People see what is in it for them before being asked to do anything.",
      "Every step removed from sharing is one less chance to give up.",
      "Progress tracking gives people a reason to return and finish.",
      "Testimonials reduce doubt about whether rewards are real.",
      "Invitations are often opened on a different device from the one that sent them.",
    ],
    reflection: "Incentives only work when people understand them. I learned to treat reward rules as interface content to be designed, not terms to be tucked away.",
  },
  "emozioni-edu": {
    tldr: {
      product: "An Italian educational platform connecting parents with tutors and learning programmes.",
      project: "A redesign for clarity, usability and trust.",
      role: "Product Designer, redesigning the experience from research to final interface.",
      problem: "Parents struggle to find tutors they trust and to choose with confidence.",
      outcome: "1,600+ users in Italy across teachers, parents and students.",
    },
    context: [
      "Choosing a tutor for a child is a careful decision. Parents need to understand who the tutor is, what the programme offers and how to compare options.",
      "The content was also a mix of Italian and English, so the product's scope had to be translated and restructured before it could be designed clearly.",
    ],
    discovery: "I began by translating and reorganising the existing content to understand what the platform offered, then looked at where structure and navigation made comparison difficult.",
    decisionNotes: [
      "Trust signals sit where parents make decisions, not on a separate page.",
      "Simpler navigation helps parents and tutors find their own path quickly.",
      "Plain structure makes programmes easier to compare.",
    ],
    reflection: "Working across two languages showed me that content structure has to come before interface polish. I couldn't design a clear path through information I hadn't first understood.",
  },
  "dijos-ordering": {
    tldr: {
      product: "A marketplace for food, local businesses, skilled professionals and verified delivery.",
      project: "One consistent experience across several very different services.",
      role: "Product Designer, leading research, information architecture, flows, design system and prototypes.",
      problem: "People juggle separate apps to order, hire, deliver and communicate.",
      outcome: "A unified platform, with 311+ additional customer engagements and qualified rider applications.",
    },
    context: [
      "Ordering dinner, hiring a professional and sending a parcel are different jobs, each with its own steps and its own reasons to hesitate. Spread across apps, every one needs a new account, a new pattern and new trust.",
      "Bringing them together only helps if the result is not more complicated than the apps it replaces.",
    ],
    discovery: "I looked at each service journey side by side to find what could be shared, such as discovery, communication, payment and tracking, and what had to stay specific.",
    decisionNotes: [
      "One account and one set of patterns for tasks people repeat every week.",
      "Clear categories and search keep breadth from turning into clutter.",
      "Each audience sees the tools its job needs, on a shared foundation.",
      "Shorter ordering and booking paths reduce drop-off points.",
      "Messaging and calls let both sides confirm details before committing.",
      "Shared components let new services be added without a new design language.",
    ],
    reflection: "A multi-service product is won in the shared parts. Designing the common patterns first made each new service feel familiar instead of bolted on.",
    metrics: [{ value: "311+", label: "additional customer engagements and qualified rider applications" }],
  },
};

caseDetails["vibed-eu"].metrics = [{ value: "347+", label: "new users within four months" }, { value: "62%", label: "increase in referrals" }];
caseDetails["emozioni-edu"].metrics = [{ value: "1,600+", label: "users in Italy" }];
