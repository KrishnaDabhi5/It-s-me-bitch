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
  { value: "8", label: "Freelancer profiles managed", note: "Bidding and deal conversion at SparkBeta Tech." },
  { value: "~10", label: "Researched proposals per hour", note: "My working pace. Capacity, not a promise." },
  { value: "~40%", label: "Estimated bid-view rate", note: "Self-tracked. A view is not a reply or a win." },
  { value: "2", label: "Independent Upwork clients", note: "Clients I now work with directly." },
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
  {
    topic: "Use of AI",
    typical: "None, or copy-pasted AI text",
    me: "AI-powered research and tracking, with every message written and checked by me",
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

export const aiEdge = {
  credential: "B.Tech in Artificial Intelligence & Data Science, SCET Surat",
  points: [
    {
      icon: "zap",
      title: "AI-powered speed",
      text: "I use AI to research jobs, prospects and competitors in minutes, so more of my time goes into the proposal itself.",
    },
    {
      icon: "cpu",
      title: "I know how the algorithms work",
      text: "As an AI engineer I understand how search and recommendation systems rank profiles and posts, and I optimise for them.",
    },
    {
      icon: "sparkles",
      title: "AI strategy for your business",
      text: "Beyond bidding, I can show you where AI saves time in your own workflow, from client research to reporting.",
    },
    {
      icon: "languages",
      title: "IELTS-trained English",
      text: "Polished written and spoken English, so international clients get clear, confident communication every time.",
    },
  ],
  note: "AI speeds up the work. It never replaces judgment: every message is written and checked by me.",
};

export type ServiceData = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  provides: string[];
  whoNeedsIt: string[];
  cta: string;
  ctaMessage: string;
};

export const services: ServiceData[] = [
  {
    id: "upwork",
    eyebrow: "Service 01",
    title: "Upwork Bidding & Account Management",
    intro: "I find the right jobs, write proposals that fit each client, handle the conversation and help you close. You focus on delivery.",
    provides: [
      "Daily job research and shortlisting",
      "Personalised proposal for every job",
      "Client chat, follow-ups and call scheduling",
      "Quotations, negotiation and closing",
      "Profile advice and weekly reporting",
    ],
    whoNeedsIt: [
      "Freelancers sending proposals but getting few replies",
      "Agencies and software companies that need a dedicated bidder",
      "Anyone who would rather deliver than hunt for work",
    ],
    cta: "Discuss Upwork",
    ctaMessage: "Hi Krishna, I'd like to discuss Upwork bidding and account management.",
  },
  {
    id: "linkedin",
    eyebrow: "Service 02",
    title: "LinkedIn Profile Management & Lead Generation",
    intro: "A professional profile and a steady outreach routine, so the right people find you, trust you and start a conversation.",
    provides: [
      "Daily posting and personal branding",
      "Profile optimisation (LinkedIn SEO)",
      "20 personalised connection requests a day to CEOs, founders, CTOs, managers and HR",
      "Comments, reactions and personal messages that start conversations",
      "Live daily tracker you can check anytime, plus a monthly report",
    ],
    whoNeedsIt: [
      "Freelancers and consultants who want inbound enquiries",
      "Founders building authority with decision-makers",
      "Professionals whose profile undersells their experience",
    ],
    cta: "Discuss LinkedIn",
    ctaMessage: "Hi Krishna, I'd like to discuss LinkedIn profile management and lead generation.",
  },
];

export const steps = [
  { title: "Discovery call", text: "Your services, ideal clients, rates and goals." },
  { title: "Profile review", text: "An honest look at what is working and what is not." },
  { title: "Strategy", text: "Targets, messaging and how we measure success." },
  { title: "Daily execution", text: "Proposals or outreach, replies, calls and quotes." },
  { title: "Weekly tracking", text: "Clear reporting and adjustments as we learn." },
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
        tagline: "Full business development support for one profile",
        inr: "₹15,000",
        usd: "$450",
        features: [
          "1 Upwork profile managed",
          "Up to 200 tailored proposals / month per profile",
          "Profile audit and positioning",
          "Discovery-call scheduling and meetings",
          "Quotations, budgets and timelines",
          "Negotiation and closing support",
          "Weekly report and call",
        ],
        cta: "Start with Focus",
      },
      {
        name: "Growth",
        tagline: "Full business development support for two profiles",
        inr: "₹28,000",
        usd: "$850",
        highlight: true,
        features: [
          "2 Upwork profiles managed",
          "Up to 200 tailored proposals / month per profile",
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
        inr: "From ₹40,000",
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
        name: "Solo",
        tagline: "Full LinkedIn growth for one profile",
        inr: "₹15,000",
        usd: "$500",
        features: [
          "1 LinkedIn profile managed",
          "Daily posting and personal branding",
          "Profile optimisation (LinkedIn SEO)",
          "Up to 20 connection requests a day to decision-makers*",
          "Personalised messages and follow-ups",
          "Daily comments and reactions on relevant posts",
          "Relationship building with high-value prospects",
          "Live daily tracker + monthly report",
        ],
        cta: "Start with Solo",
      },
      {
        name: "Duo",
        tagline: "Full LinkedIn growth for two profiles",
        inr: "₹28,000",
        usd: "$950",
        highlight: true,
        features: [
          "2 LinkedIn profiles managed",
          "Daily posting and personal branding",
          "Profile optimisation (LinkedIn SEO)",
          "Up to 20 connection requests a day to decision-makers*",
          "Personalised messages and follow-ups",
          "Daily comments and reactions on relevant posts",
          "Relationship building with high-value prospects",
          "Live daily tracker + monthly report",
        ],
        cta: "Choose Duo",
      },
      {
        name: "Team",
        tagline: "Full LinkedIn growth for three profiles",
        inr: "₹40,000",
        usd: "$1,350",
        features: [
          "3 LinkedIn profiles managed",
          "Daily posting and personal branding",
          "Profile optimisation (LinkedIn SEO)",
          "Up to 20 connection requests a day to decision-makers*",
          "Personalised messages and follow-ups",
          "Daily comments and reactions on relevant posts",
          "Relationship building with high-value prospects",
          "Live daily tracker + monthly report",
        ],
        cta: "Choose Team",
      },
    ],
  },
  bundle: {
    label: "Combined",
    plans: [
      {
        name: "Pipeline Partner",
        tagline: "1 Upwork profile + 1 LinkedIn profile, one partner",
        inr: "₹27,000",
        usd: "$900",
        highlight: true,
        features: [
          "Upwork: everything in Focus, up to 200 proposals / month",
          "LinkedIn: everything in Solo, daily posting and outreach",
          "One shared pipeline and live daily tracker",
          "Saves ₹3,000 / $50 a month against buying separately",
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
  "Month-to-month, no lock-in",
  "Onboarding included",
  "You approve key decisions",
];

export const excluded = [
  "Upwork Connects and platform fees",
  "LinkedIn Premium",
  "Delivering the projects",
  "Guaranteed wins. Nobody honest can promise those.",
];

export const faqs = [
  {
    q: "How does your Upwork bidding service work?",
    a: "After a discovery call and profile review, I shortlist relevant jobs daily, write a tailored proposal for each, manage replies and follow-ups, and move good conversations to a call and a quote. You get a weekly report.",
  },
  {
    q: "Do you guarantee project wins?",
    a: "No. Wins depend on your profile, rates, niche and the client's decision. I commit to consistent, high-quality effort, honest reporting and clear recommendations.",
  },
  {
    q: "Do you handle client communication?",
    a: "Yes. I reply to messages, qualify clients, follow up, schedule calls and prepare quotations. You approve the important decisions, like final pricing and scope.",
  },
  {
    q: "Can I hire you for just Upwork or just LinkedIn?",
    a: "Yes. Each service is available on its own. The combined plan is for people who want both at a lower total price.",
  },
  {
    q: "Can you manage international accounts?",
    a: "Yes. I work with clients in India, the USA, UK, Canada, Australia and Europe, and we agree on overlap hours at the start.",
  },
  {
    q: "How do you report performance?",
    a: "A weekly report on proposals sent, views, replies and calls booked, with notes on what to change. Views, replies and wins are always reported separately.",
  },
  {
    q: "Is there a long-term contract?",
    a: "No. Engagements are month-to-month. I'd rather earn your continued business.",
  },
];
