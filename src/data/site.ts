export const site = {
  name: "Krishna Dabhi",
  role: "Business Development Partner for Upwork & LinkedIn",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://krishnadabhi.vercel.app",
  // Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel (or .env.local). When empty, the email card is hidden.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  whatsappDisplay: "+91 72010 88193",
  whatsappNumber: "917201088193",
  linkedin: "https://www.linkedin.com/in/krishna-dabhi-b35259251/",
  location: "Surat, India",
  calendly: "https://calendly.com/krishnadabhi59/30min",
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
};

export const whatsappLink = (text = "Hi Krishna, I found your website and would like to discuss Upwork / LinkedIn management.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export const metrics = [
  {
    value: "8",
    label: "Freelancer profiles managed",
    note: "Handled at SparkBeta Tech as a Business Development Executive: bidding, client communication and deal conversion.",
  },
  {
    value: "~10",
    label: "Proposals per hour, working pace",
    note: "My pace when shortlisting and sending researched proposals. It is capacity, not a promise of results.",
  },
  {
    value: "~40%",
    label: "Estimated bid-view rate",
    note: "Self-tracked estimate. I verify it against your own Upwork dashboard, and a view is not a reply or a win.",
  },
  {
    value: "2",
    label: "Independent Upwork clients",
    note: "Active clients I now work with directly, alongside my earlier agency-side experience.",
  },
];

export const comparison = [
  {
    topic: "Proposals",
    typical: "Generic templates sent at volume",
    me: "Shortlisted jobs, each proposal written for that client's brief",
  },
  {
    topic: "After the bid",
    typical: "You get a notification and handle the rest",
    me: "I reply, qualify, follow up and book the call",
  },
  {
    topic: "Pricing the deal",
    typical: "Left to you",
    me: "Quotation, budget and timeline estimates prepared with you",
  },
  {
    topic: "Reporting",
    typical: "A bid count",
    me: "What was sent, viewed, answered and why, with next steps",
  },
  {
    topic: "Relationship",
    typical: "Task-based",
    me: "A partner invested in your pipeline and your reputation",
  },
];

export const strengths = [
  {
    icon: "brain",
    title: "Buyer psychology",
    text: "Clients rarely write what they actually need. I read the brief, the budget signals and the hesitation behind it, then answer the real question.",
  },
  {
    icon: "message",
    title: "Consultative communication",
    text: "Clear, honest, persuasive messages that help a client decide, with no pressure tactics and no empty hype.",
  },
  {
    icon: "shield",
    title: "Objection handling",
    text: "Price, trust, timeline, scope. I know the objections that stall deals and how to address them calmly and early.",
  },
  {
    icon: "handshake",
    title: "Negotiation and closing",
    text: "From the first call to an accepted offer: scoping, positioning your rate and keeping both sides comfortable with the deal.",
  },
  {
    icon: "repeat",
    title: "Strategic follow-ups",
    text: "Most deals are won in the follow-up. I keep conversations warm with timing and relevance, not nagging.",
  },
  {
    icon: "file",
    title: "Quotes and realistic estimates",
    text: "Professional quotations with budgets and timelines that protect your margins and your credibility.",
  },
];

export type ServiceData = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  provides: string[];
  whoNeedsIt: string[];
  problems: string[];
  workflow: string[];
  deliverables: string[];
  cta: string;
  ctaMessage: string;
};

export const services: ServiceData[] = [
  {
    id: "upwork",
    eyebrow: "Service 01",
    title: "Upwork Bidding & Account Management",
    intro:
      "I find the right opportunities, write proposals that fit each client, handle the conversation and help you close. You focus on delivery.",
    provides: [
      "Daily job research and opportunity shortlisting",
      "Personalised, job-specific cover letters",
      "Profile analysis, positioning and optimisation advice",
      "Client chat, follow-ups and lead nurturing",
      "Call scheduling, meetings and negotiation",
      "Quotations, budget and timeline estimates",
      "Lead qualification and deal closing",
      "Bidding and account performance tracking",
    ],
    whoNeedsIt: [
      "Freelancers who send proposals but get few replies",
      "Established freelancers who want a steadier pipeline",
      "Agencies and software companies that need a dedicated bidder",
      "Anyone who would rather spend time delivering than hunting",
    ],
    problems: [
      "Proposals that look like everyone else's",
      "Good leads lost because replies and follow-ups come late",
      "Unclear positioning on the profile",
      "No time to qualify clients or prepare quotes",
    ],
    workflow: [
      "Understand your services, ideal client and rates",
      "Review your profile and past proposals",
      "Define job filters, budgets and proposal angles",
      "Shortlist, write and send tailored proposals daily",
      "Manage replies, follow-ups, calls and quotes",
      "Report on results and refine every week",
    ],
    deliverables: [
      "Targeted, personalised proposals every working day",
      "Handled client conversations and follow-ups",
      "Prepared quotations and call scheduling",
      "Weekly performance report with next steps",
      "Profile improvement recommendations",
    ],
    cta: "Discuss Upwork management",
    ctaMessage: "Hi Krishna, I'd like to discuss Upwork bidding and account management.",
  },
  {
    id: "linkedin",
    eyebrow: "Service 02",
    title: "LinkedIn Profile Management & Lead Generation",
    intro:
      "A professional presence and a steady outreach routine, so the right people find you, trust you and start a conversation. This is business development on LinkedIn, not just posting.",
    provides: [
      "Profile optimisation: headline, About, Featured, positioning",
      "Personal-brand direction and content planning",
      "Post drafting, scheduling and account management",
      "Target audience and prospect research",
      "Relevant connection building with personalised requests",
      "Professional outreach messaging and follow-ups",
      "Inbound and outbound lead handling",
      "Relationship building that leads to calls",
    ],
    whoNeedsIt: [
      "Freelancers and consultants who want inbound enquiries",
      "Founders and business owners building authority",
      "Agencies looking for outbound conversations with decision-makers",
      "Professionals whose profile undersells their experience",
    ],
    problems: [
      "A profile that does not explain what you do or for whom",
      "Inconsistent posting with no clear strategy",
      "Connection requests and messages that get ignored",
      "Warm leads that go cold without follow-up",
    ],
    workflow: [
      "Clarify your offer, audience and goals",
      "Audit and rewrite your profile",
      "Build a content and outreach plan",
      "Research prospects and start personalised outreach",
      "Handle replies, follow-ups and booking",
      "Track what works and adjust monthly",
    ],
    deliverables: [
      "Optimised profile copy, ready to publish",
      "Monthly content plan with approved drafts",
      "Prospect list and personalised outreach",
      "Managed conversations and follow-ups",
      "Monthly report on activity and conversations",
    ],
    cta: "Discuss LinkedIn management",
    ctaMessage: "Hi Krishna, I'd like to discuss LinkedIn profile management and lead generation.",
  },
];

export const steps = [
  {
    title: "Discovery & requirement analysis",
    text: "A short call to understand your services, ideal clients, rates and what a good outcome looks like, including what you have not said yet.",
  },
  {
    title: "Profile & business assessment",
    text: "I review your Upwork or LinkedIn profile, past proposals and positioning, and tell you plainly what is working and what is not.",
  },
  {
    title: "Strategy development",
    text: "We agree on targets, job filters or audience, messaging angles and how success will be measured.",
  },
  {
    title: "Execution & management",
    text: "I run the daily work: research, proposals or outreach, replies, follow-ups, calls and quotations, with you approving the important decisions.",
  },
  {
    title: "Tracking & optimisation",
    text: "Weekly reporting on what was sent, viewed and answered, followed by adjustments to your approach.",
  },
];

export type Plan = {
  name: string;
  tagline: string;
  inr: string;
  usd: string;
  suffix?: string;
  features: string[];
  highlight?: boolean;
  cta: string;
};

export const pricing: Record<"upwork" | "linkedin" | "bundle", { label: string; plans: Plan[] }> = {
  upwork: {
    label: "Upwork",
    plans: [
      {
        name: "Focus",
        tagline: "For one freelancer building steady momentum",
        inr: "₹15,000",
        usd: "$450",
        features: [
          "1 Upwork profile",
          "Up to 80 tailored proposals / month",
          "Daily job research and shortlisting",
          "Client chat and follow-ups",
          "Weekly performance summary",
          "Monthly 30-minute strategy call",
        ],
        cta: "Start with Focus",
      },
      {
        name: "Growth",
        tagline: "Full business development support",
        inr: "₹28,000",
        usd: "$850",
        highlight: true,
        features: [
          "1 Upwork profile",
          "Up to 200 tailored proposals / month",
          "Profile audit and positioning",
          "Discovery-call scheduling and meetings",
          "Quotations, budgets and timelines",
          "Negotiation and closing support",
          "Weekly report and call",
        ],
        cta: "Choose Growth",
      },
      {
        name: "Agency",
        tagline: "For agencies and teams with several profiles",
        inr: "From ₹45,000",
        usd: "From $1,500",
        features: [
          "Up to 3 profiles",
          "Everything in Growth, per profile",
          "Shared lead pipeline and tracking",
          "Weekly strategy call",
          "Additional profiles quoted per profile",
        ],
        cta: "Request an agency quote",
      },
    ],
  },
  linkedin: {
    label: "LinkedIn",
    plans: [
      {
        name: "Presence",
        tagline: "A credible profile and consistent visibility",
        inr: "₹15,000",
        usd: "$500",
        features: [
          "Profile optimisation (headline, About, Featured)",
          "Positioning and personal-brand direction",
          "8 posts / month, planned, drafted and scheduled",
          "Daily engagement routine",
          "Monthly report",
        ],
        cta: "Start with Presence",
      },
      {
        name: "Leads",
        tagline: "Presence plus structured outreach",
        inr: "₹30,000",
        usd: "$950",
        highlight: true,
        features: [
          "Profile optimisation and positioning",
          "4 posts / month",
          "Audience and prospect research",
          "Up to ~100 personalised connection requests / week*",
          "Follow-up sequences and reply handling",
          "Lead sheet and call booking",
          "Weekly report",
        ],
        cta: "Choose Leads",
      },
    ],
  },
  bundle: {
    label: "Combined",
    plans: [
      {
        name: "Pipeline Partner",
        tagline: "Upwork Growth + LinkedIn Leads, one partner",
        inr: "₹50,000",
        usd: "$1,450",
        highlight: true,
        features: [
          "Upwork Growth: 1 profile, up to 200 proposals / month",
          "LinkedIn Leads: profile, posts and outreach",
          "One shared pipeline and weekly report",
          "Saves $350 / ₹8,000 a month against buying separately",
        ],
        cta: "Choose Pipeline Partner",
      },
      {
        name: "Custom",
        tagline: "A different mix, more profiles or other volume",
        inr: "Let's talk",
        usd: "Let's talk",
        features: [
          "Tell me your goals and volume",
          "I propose a scope and a fixed monthly price",
          "No obligation",
        ],
        cta: "Request a custom quote",
      },
    ],
  },
};

export const included = [
  "Month-to-month. No long lock-in.",
  "Onboarding and profile review are part of the first month.",
  "You approve strategy and important messages. I handle the daily work.",
];

export const excluded = [
  "Upwork Connects, Freelancer/Agency Plus subscriptions and platform fees (paid by you to Upwork)",
  "LinkedIn Premium or Sales Navigator, if you want it",
  "Delivering the projects themselves",
  "Guaranteed wins, replies or leads. Nobody honest can promise those.",
];

export const faqs = [
  {
    q: "How does your Upwork bidding service work?",
    a: "We start with a discovery call and a profile review. I then shortlist relevant jobs daily, write a tailored proposal for each, manage replies and follow-ups, and move promising conversations to a call and a quotation. You get a weekly report showing what was sent, viewed and answered.",
  },
  {
    q: "Do you guarantee project wins?",
    a: "No. Wins depend on your profile, rates, niche and the client's decision, and anyone guaranteeing them is not being straight with you. What I commit to is consistent, high-quality effort, honest reporting and clear recommendations to improve your results.",
  },
  {
    q: "Do you work with multiple freelancer profiles?",
    a: "Yes. At SparkBeta Tech I managed about 8 freelancer profiles at once. For agencies and teams I offer multi-profile plans with a shared pipeline.",
  },
  {
    q: "Do you write personalised proposals?",
    a: "Yes. Every proposal is written for the specific job and client, using your experience, rate and positioning. I work from a tested structure, but the content is never a copy-paste template.",
  },
  {
    q: "Do you handle client communication?",
    a: "Yes. I respond to messages, ask qualifying questions, follow up, schedule calls, join meetings when needed and prepare quotations. You approve the important decisions, such as final pricing and scope.",
  },
  {
    q: "Can you manage international accounts?",
    a: "Yes. I work with clients in India, the USA, UK, Canada, Australia and Europe. We agree on overlap hours and how we stay in touch at the start. I use your account through the access method you are comfortable with, and I do not ask you to share anything you should not.",
  },
  {
    q: "How do you report performance?",
    a: "A weekly report covering proposals sent, views, replies, calls booked and notes on what to change. I define each metric clearly, so views, replies and wins are never blurred together.",
  },
  {
    q: "What is your monthly pricing?",
    a: "For international clients, Upwork plans start at $450/month and LinkedIn plans at $500/month. In India, plans start at ₹15,000/month. Full details are in the pricing section above.",
  },
  {
    q: "Can I hire you for LinkedIn management only?",
    a: "Yes. LinkedIn Presence and LinkedIn Leads are available as standalone services.",
  },
  {
    q: "Can I hire you for Upwork management only?",
    a: "Yes. Upwork Focus, Growth and Agency plans are standalone. The combined plan is for people who want both channels working together at a lower total price.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No. Engagements are month-to-month. I would rather earn your continued business through results and communication.",
  },
];
