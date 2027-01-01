
export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type ProjectStatus = "Live" | "Pre-launch" | "In progress";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectVideo = {
  src: string;
  poster: string;
  width: number;
  height: number;
  title: string;
  description: string;
  /** What to look for while watching. Also serves people who can't see the video. */
  points: string[];
};

/** The homepage only hints at a project: a cropped screenshot or one striking fact. */
export type Glimpse =
  | { kind: "image"; src: string; width: number; height: number }
  | { kind: "fact"; value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  role: string;
  notes: string[];
  impact?: string[];
  stack: string[];
  status: ProjectStatus;
  /** Featured projects ask a question on the homepage and answer it in the case study. */
  featured?: { question: string; answer: string; glimpse: Glimpse };
  media?: { kind: "phone" | "browser"; images: ProjectImage[]; video?: ProjectVideo };
  /** An ordered flow, for systems whose screens are private to the client. */
  flow?: { title: string; steps: { label: string; detail: string }[] };
  result?: { before: string; after: string; label: string };
  /** Client work stays anonymous: no name, logo, link, screenshot or commercial detail. */
  confidential?: boolean;
  href?: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
  primary?: boolean;
};

export type Experience = {
  period: string;
  role: string;
  organization: string;
  points: string[];
};

export type Fact = {
  label: string;
  value: string;
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  download?: string;
};

export type Social = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Ogabi David",
  nickname: "Gabi",
  brand: "GABI",
  siteName: "GABI's Workspace",
  role: "Mobile and full-stack software engineer",
  location: "Nigeria",
  timezone: "WAT (UTC+1)",
  email: "gabisworkspace@outlook.com",
  url: "https://gabis-workspace.vercel.app",
  github: "https://github.com/GABIs-Hub",
  linkedin: "https://linkedin.com/in/david-ogabi-b77a2a31a",
  whatsapp: "https://wa.me/2349027876679",
  googleSiteVerification: "LEwvAXqy9PxUPX7lqUi6YSK4Vu0vqK5n3TUWKKH5ugk",
  title: "Ogabi David · Software Engineer | Flutter, Mobile & Full-Stack",
  description:
    "Portfolio of Ogabi David (Gabi), a software engineer in Nigeria building Flutter mobile products and full-stack applications with React, Next.js, TypeScript, and PostgreSQL.",
  keywords: [
    "Ogabi David",
    "Gabi",
    "Gabi's Workspace",
    "Software Engineer",
    "Flutter Developer",
    "Mobile Developer",
    "Full-Stack Developer",
    "Frontend Developer",
    "Next.js Developer",
    "Nigeria",
  ],
};

export const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Project enquiry")}`;

/**
 * The CV is served as a static file from `public/cv/`.
 * Drop the PDF at `public/cv/Ogabi_David_Upgraded_CV.pdf` and every CV link on the site picks it up.
 */
export const cv = {
  href: "/cv/Ogabi_David_Upgraded_CV.pdf",
  fileName: "Ogabi-David-CV.pdf",
  label: "Download CV",
};

export const navItems: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const heroFacts: Fact[] = [
  { label: "Now", value: "BizLedger 1.0, an offline sales and stock app" },
  { label: "Testing", value: "650+ automated tests across my two main systems" },
  { label: "Team", value: "Led 12 interns; part of a 12-developer team" },
  { label: "Based in", value: `${siteConfig.location} · ${siteConfig.timezone}` },
];

export const projects: Project[] = [
  {
    slug: "bizledger",
    title: "BizLedger",
    category: "Flutter app · Small business",
    summary:
      "A sales, stock and debt book for Nigerian shops that works with no internet and no account.",
    problem:
      "Many small shops run on a paper notebook. It can't warn an owner that stock is low, show who still owes money, or separate profit from revenue. Most apps that can do this assume a steady connection.",
    role: "Sole designer and developer",
    notes: [
      "Records live on the phone in SQLite through Drift, with versioned schema migrations. The app keeps working when the network doesn't.",
      "Completing a sale reduces stock, writes the stock history and creates any customer debt in a single transaction. If one step fails, none of them are saved.",
      "Each sale keeps a snapshot of its cost and selling price, so changing a price today never rewrites last month's profit.",
      "Payments are the only source of truth for a debt. \"Mark as paid\" records a real payment for the remainder, and a debt with payments can't be deleted.",
      "Riverpod manages state in a feature-first structure, with repositories between the screens and the database.",
    ],
    impact: [
      "Version 1.0 is built and has been tried by several testers. Sales, credit, part payments, stock, expenses, reports, reminders and backup all work offline.",
      "Next is optional sign-in and cloud backup, using a small TypeScript service on Neon. It is in development and not part of 1.0.",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Drift", "SQLite"],
    status: "Pre-launch",
    featured: {
      question: "What happens to a shop's books if the phone dies halfway through a sale?",
      answer:
        "Nothing breaks. The sale, the stock change and any customer debt are saved as one database transaction. Either all of it is recorded, or none of it is, so the books can never disagree with the shelf.",
      glimpse: { kind: "image", src: "/work/bizledger-debts.webp", width: 720, height: 1520 },
    },
    media: {
      kind: "phone",
      video: {
        src: "/work/bizledger-credit-sale.mp4",
        poster: "/work/bizledger-credit-sale-poster.webp",
        width: 540,
        height: 1140,
        title: "Selling on credit",
        description: "The real app, recorded with a made-up shop.",
        points: [
          "Two items go into the basket, and the total updates.",
          "The sale is set to credit for a new customer, due in a week.",
          "Completing it adds the sale to today's total.",
          "The customer now appears under debts, with the right amount and due date.",
        ],
      },
      images: [
        { src: "/work/bizledger-dashboard.webp", alt: "BizLedger dashboard with today's revenue, profit, sales count and outstanding debt", caption: "Dashboard" },
        { src: "/work/bizledger-new-sale.webp", alt: "BizLedger new sale screen with a basket, payment methods and a total", caption: "New sale" },
        { src: "/work/bizledger-debts.webp", alt: "BizLedger customer debts with part payments and overdue labels", caption: "Customer debts" },
        { src: "/work/bizledger-inventory.webp", alt: "BizLedger inventory with stock counts and a low-stock warning", caption: "Inventory" },
        { src: "/work/bizledger-reports.webp", alt: "BizLedger monthly report with revenue, expenses, profit and a trend chart", caption: "Reports" },
      ],
    },
  },
  {
    slug: "sales-and-stock-system",
    title: "Sales and stock system",
    category: "Full-stack web · Confidential client",
    summary:
      "A web system for a business where several staff sell from the same stock.",
    problem:
      "When several people sell from one stock, two of them can sell the last item, and a mistake can be quietly erased. The system has to prevent the first and keep a record of the second.",
    role: "Sole designer and developer",
    notes: [
      "The server checks the person's role, the price and the stock again when a sale is completed. It never trusts numbers sent by the browser.",
      "Completed sales are cancelled, never deleted. The record stays, with an audit entry showing who changed it.",
      "People see only what their role needs. Sales staff never see cost prices.",
      "More than 230 automated tests run on every push, some against a real PostgreSQL database and some in a browser.",
    ],
    impact: ["The agreed scope is built and tested. It is not online yet."],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Neon Auth", "Playwright"],
    status: "Pre-launch",
    featured: {
      question: "Two people sell the last item at the same moment. Who gets it?",
      answer:
        "Whoever finishes first, and the other is told how many are left. I designed a reservation system for this, then left it out. Checking the stock once, at the moment of sale, solved the problem with nothing to expire or clean up.",
      glimpse: { kind: "fact", value: "1 left", label: "and two people are selling it" },
    },
    confidential: true,
    flow: {
      title: "What happens when a sale is completed",
      steps: [
        { label: "Check", detail: "Role, price and stock are verified on the server" },
        { label: "Save", detail: "The sale and its items are written" },
        { label: "Move stock", detail: "Stock drops, with a history entry" },
        { label: "Record", detail: "An audit entry says who did it" },
        { label: "Commit", detail: "Everything is saved, or nothing is" },
      ],
    },
  },
  {
    slug: "gabi",
    title: "GABI brand studio",
    category: "Full-stack web · AI product",
    summary:
      "Describe a business in a sentence and get a brand kit: name, colours, fonts, logo and tone of voice.",
    problem:
      "A new business needs a brand that holds together, not a folder of unrelated generated images. AI tools also fail when a key is missing or a provider is down.",
    role: "Sole designer and developer",
    notes: [
      "It began as a Google AI Studio starter template. I then reworked the architecture, data handling, sign-in and AI layer into my own product.",
      "The text gateway tries OpenAI, Anthropic and Google Gemini in turn, with timeouts and cooldowns for a provider that is failing.",
      "A deterministic generator produces a full identity offline, which also makes the app testable without paying for AI calls.",
      "A Simple view explains the brand in plain language. A Studio view gives designers the full toolkit.",
    ],
    impact: [
      "The core studio works. I am preparing it for a public launch.",
    ],
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Drizzle", "Vitest"],
    status: "In progress",
    featured: {
      question: "How does an AI product keep working when the AI doesn't?",
      answer:
        "It never depends on a single provider. If one fails, the next takes over. If all of them fail, a built-in generator creates the whole brand with no AI call. The recording below was made with no API key.",
      glimpse: { kind: "image", src: "/work/gabi-new-brand-poster.webp", width: 1280, height: 800 },
    },
    media: {
      kind: "browser",
      video: {
        src: "/work/gabi-new-brand.mp4",
        poster: "/work/gabi-new-brand-poster.webp",
        width: 1280,
        height: 800,
        title: "From one sentence to a brand",
        description: "The real app, recorded with no AI key connected.",
        points: [
          "One sentence describes a small bakery.",
          "The built-in generator creates the identity on its own.",
          "The result has a logo, colours, fonts, values and a tone of voice.",
        ],
      },
      images: [
        { src: "/work/gabi-brand.webp", alt: "GABI showing a finished brand identity for a sample coffee roastery", caption: "A generated brand, in Simple view" },
      ],
    },
  },
  {
    slug: "architect-portfolio",
    title: "Architect's portfolio",
    category: "Website · Confidential client",
    summary:
      "A portfolio for an architect, rebuilt so that it opens fast on a phone.",
    problem:
      "An architect's site is judged like a building: on proportion, detail and how it feels to move through. The first version was slow to show anything on a phone.",
    role: "Design and development",
    notes: [
      "The page is generated at build time, so its content no longer waits for JavaScript.",
      "Fonts are served from the site itself and loaded early, instead of from a third party.",
      "Text contrast, keyboard focus and reduced motion meet WCAG AA targets, checked by automated tests.",
    ],
    result: { before: "56", after: "95", label: "Mobile Lighthouse performance" },
    stack: ["React", "TypeScript", "Vercel"],
    status: "Live",
    featured: {
      question: "The site looked finished. So why did phones see a blank page first?",
      answer:
        "Nothing was in the page until the JavaScript arrived. I had the build write the full page in advance. Then the live site was still blank, because the host was running a shorter build that skipped that step. Fixing one setting made the work count.",
      glimpse: { kind: "fact", value: "56 → ?", label: "mobile performance score" },
    },
    confidential: true,
  },
  {
    slug: "portfolio",
    title: "This portfolio",
    category: "Website · Live",
    summary: "A server-rendered Next.js site with typed content and very little client code.",
    problem:
      "A portfolio should prove its claims. This one is written from what is in the code of each project.",
    role: "Design and development",
    notes: [
      "All copy and project data live in one typed file, so a missing field fails the build.",
      "Pages are generated ahead of time. Only the menu, theme switch and small motion effects run in the browser.",
      "Each page generates its own share image, metadata and structured data.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Live",
  },
  {
    slug: "student-budget-tracker",
    title: "MainBudget",
    category: "Android app · Early prototype",
    summary: "A native Android budget tracker built around campus shops and restaurants.",
    problem:
      "Student spending is irregular and concentrated in a few campus shops. General finance apps don't reflect that.",
    role: "Design and development",
    notes: [
      "Written in Kotlin with Jetpack Compose, a ViewModel and a Firebase repository.",
      "Transactions and budget setup have first versions. Weekly, monthly and semester reports are still to be built.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Firebase"],
    status: "In progress",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const otherProjects = projects.filter((project) => !project.featured);

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobile",
    primary: true,
    items: ["Flutter", "Dart", "Riverpod", "Drift", "SQLite", "Kotlin", "Jetpack Compose", "Android"],
  },
  {
    title: "Web",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Backend and data",
    items: ["Node.js", "REST APIs", "PostgreSQL", "Neon", "Prisma", "Firebase", "Supabase", "Sanity"],
  },
  {
    title: "Tooling and design",
    items: ["Better Auth", "Paystack", "Git", "GitHub", "GitLab", "Vercel", "Netlify", "Figma", "VS Code"],
  },
];

export const learning = ["Swift", "SwiftUI"];

export const experience: Experience[] = [
  {
    period: "Jul 2025 – Present",
    role: "Frontend Developer",
    organization: "NACOS DU Software Development Team",
    points: [
      "Shipped 15+ production UI components for a student election platform used by 200+ students, including authentication and vote-progress flows.",
      "Delivered 10+ pages and components from Figma specifications with responsive layouts, animations, and reusable interface patterns.",
      "Collaborated within a 12-developer team using structured Git branching, code review, and shared delivery workflows.",
    ],
  },
  {
    period: "Jul 2025 – Present",
    role: "Freelance Software Developer",
    organization: "Independent client projects",
    points: [
      "Delivered 5+ client websites and software projects with Next.js, TypeScript, React, and Tailwind CSS from requirements through production deployment.",
      "Built BizLedger (Flutter, Drift/SQLite) to version 1.0 and a sales and stock system for a confidential client (Next.js, PostgreSQL, Prisma) to its full agreed scope.",
      "Set up continuous integration and 230+ automated tests for the client system, covering the database, the server and the browser.",
    ],
  },
  {
    period: "Jul – Sep 2026",
    role: "Software Engineering Intern, Team Lead",
    organization: "GBanner Systems Ltd., Ibadan",
    points: [
      "Led 12 interns on the company website during a 12-week placement, and kept leading the team after it ended.",
      "Assigned roles by skill and interest, reviewed progress and UI/UX work, and reported to the project supervisor.",
      "Set up the team's shared GitHub repository, Slack workspace, Miro boards and documentation project.",
    ],
  },
  {
    period: "2024 – 2028",
    role: "Software Engineering Student",
    organization: "Dominion University, Ibadan",
    points: [
      "Building production-oriented mobile and full-stack projects alongside coursework in software engineering fundamentals, data structures, system design, and architecture.",
    ],
  },
];

export const contactLinks: ContactLink[] = [
  { label: "Email", value: siteConfig.email, href: emailHref },
  { label: "CV", value: "Download PDF", href: cv.href, download: cv.fileName },
  { label: "WhatsApp", value: "Message on WhatsApp", href: siteConfig.whatsapp, external: true },
  { label: "LinkedIn", value: "david-ogabi", href: siteConfig.linkedin, external: true },
  { label: "GitHub", value: "GABIs-Hub", href: siteConfig.github, external: true },
];

export const socials: Social[] = [
  { label: "GitHub", href: siteConfig.github },
  { label: "LinkedIn", href: siteConfig.linkedin },
  { label: "WhatsApp", href: siteConfig.whatsapp },
];
