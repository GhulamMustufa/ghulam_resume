import { Mail, Phone, ExternalLink, Monitor, Smartphone, Sparkles, Server, Code, Database, Layers, Cpu, Globe, Cloud } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/SocialIcons'
import type {
  Achievement,
  AIFocusItem,
  ContactAction,
  ContactDetail,
  Education,
  Experience,
  Project,
  Service,
  SkillGroup,
  SocialLink,
  Stat,
  Testimonial,
} from '@/types/portfolio'

export const navItems = [
  { label: 'Work', href: '/#projects' },
  { label: 'Services', href: '/#services' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'AI Focus', href: '/#ai-focus' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
]

/* Hero stat cards — context-labelled so they're meaningful at a glance */
export const heroStats: Stat[] = [
  { value: '0 rollbacks', label: '6+ consecutive sprints — Lumida Wealth' },
  { value: '100K+', label: 'Active users — Udhaar Book' },
  { value: '40%', label: 'Less startup time — Udhaar Book' },
  { value: '50%', label: 'API latency cut — Dastgyr' },
]

export const keyAchievements: Achievement[] = [
  {
    metric: 'Zero rollbacks',
    statement: 'I worked on portfolio tracking and sign-in across web, iOS and Android. Our team went six consecutive sprints without rolling back a production release.',
    company: 'Lumida Wealth',
  },
  {
    metric: '100K+ active users',
    statement: 'I built ledger, credit and payment features for small businesses. Profiling startup with Flipper helped me reduce load time by 40% with Hermes tuning, list virtualization and memoization.',
    company: 'Udhaar Book',
  },
  {
    metric: '30% more engagement',
    statement: "I simplified onboarding and revised the ordering experience for distributors using Roll in Pakistan.",
    company: "Unilever 'Roll'",
  },
  {
    metric: 'Feature development',
    statement: "On Roll, I took features from planning through testing and release. I also used Sentry reports to track down failures in the field.",
    company: "Unilever 'Roll'",
  },
  {
    metric: '50% lower API latency',
    statement: 'I helped the backend team optimize Node.js and PostgreSQL services. The platform handled three times the traffic on the existing infrastructure.',
    company: 'Dastgyr',
  },
  {
    metric: '5% → 2% crash rate',
    statement: 'I used Crashlytics to trace failures to native modules and added structured error handling across the React Native apps.',
    company: 'Dastgyr',
  },
]

export const projects: Project[] = [
  {
    slug: 'devfix',
    title: 'DevFix 🛠️',
    category: 'AI agents · Developer tools',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/devfix',
    problem: (
      <div className="flex flex-col gap-4">
        <p>A fresh checkout fails to build, even though a teammate says <i>“It works on my machine.”</i> A missing dependency or an out-of-date lockfile can be hard to spot in a long error log.</p>
        <p>I wanted a way to test a proposed fix without letting a model run commands directly on my laptop.</p>
      </div>
    ),
    solution: (
      <div className="flex flex-col gap-4">
        <p>I built <strong>DevFix</strong>, an open-source npm tool that reads a build failure, proposes a repair and tries it in a temporary environment.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Build check.</strong> DevFix runs the project’s build command, such as <code>npm run build</code>. It reports success only when that command passes.</li>
          <li><strong>Isolation.</strong> The agent runs commands inside a temporary Docker container.</li>
        </ul>
        <div className="mt-4 p-4 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border-default)]">
          <p className="font-mono text-xs text-[var(--color-text-muted)] mb-3">ARCHITECTURE: Sandboxed Verification Loop</p>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> User runs <code>devfix fix .</code></div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Spins up ephemeral Docker sandbox</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Agent loop patches files & runs shell</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">↻</span> <strong>Deterministic Verifier</strong> checks build success</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">✓</span> Fix extracted to host machine</div>
          </div>
        </div>
      </div>
    ),
    result: (
      <div className="flex flex-col gap-4">
        <p>DevFix restored the build in <strong>8 of 10 test cases</strong> covering dependency conflicts, lockfile errors and missing environment variables.</p>
        <p>A passing build answers one question. To check that the application still behaves correctly, the project also needs functional tests.</p>
      </div>
    ),
    shortProblem: "A project builds for one developer and fails for another. The challenge is testing a fix without changing the host machine.",
    shortSolution: "I built an npm tool that tries a fix in Docker and runs the build again.",
    shortResult: "DevFix restored 8 of 10 broken builds in my test set.",
    metrics: ['8 of 10 builds fixed', '10 build failures tested', 'Docker Sandboxing', 'Self-Verifying Agent'],
    stack: ['TypeScript', 'Node.js', 'Docker', 'OpenAI API', 'Bash/Shell Automation'],
    url: 'https://devfix.ghulam-mustafa.com',
    image: '/projects/devfix.jpg',
  },
  {
    slug: 'omnibid',
    title: 'OmniBid',
    category: 'LLM integration · SaaS',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/omnibid',
    problem: (
      <div className="flex flex-col gap-4">
        <p>Before spending Upwork Connects on a proposal, I want to know whether the job fits my skills and budget and whether the listing looks suspicious.</p>
        <p>A missing budget is especially tricky. If a model invents one, it can change the recommendation.</p>
      </div>
    ),
    solution: (
      <div className="flex flex-col gap-4">
        <p>I built <strong>OmniBid</strong> to review job alerts and draft proposals. Its main rule is simple. <strong>Leave missing information unknown.</strong></p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Screening.</strong> Rules flag suspicious instructions and exclude jobs below the budget threshold before a model reviews them.</li>
          <li><strong>Uncertainty.</strong> A listing with missing details gets a <code>MAYBE</code> decision and a lower confidence score.</li>
          <li><strong>Profile checks.</strong> The tool compares claims in the draft with a saved copy of the freelancer’s profile.</li>
        </ul>
        <div className="mt-4 p-4 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border-default)]">
          <p className="font-mono text-xs text-[var(--color-text-muted)] mb-3">ARCHITECTURE: Proposal checks</p>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Job Alert Ingestion</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> <strong>Listing filters</strong> (Flags suspicious posts and low budgets)</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> LLM Reasoning Engine</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Confidence Calibrator (Downgrades vague jobs)</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">✓</span> Check claims against the saved profile</div>
          </div>
        </div>
      </div>
    ),
    result: (
      <div className="flex flex-col gap-4">
        <p>I put together 28 job listings to test decisions on incomplete posts, suspected scams and prompt injection attempts.</p>
        <p>OmniBid made <strong>27 correct decisions out of 28</strong> and flagged <strong>all scam and injection examples</strong> in that set. Processing averaged 7.9 seconds per listing.</p>
      </div>
    ),
    shortProblem: "An incomplete job listing can lead to a proposal based on a budget or requirement the client never mentioned.",
    shortSolution: "I built a tool that screens job alerts, flags missing details and checks draft proposals against a saved profile.",
    shortResult: "OmniBid made the expected decision on 27 of 28 sample listings.",
    metrics: ['27/28 decisions correct', 'All sample scams flagged', '7.9s Average Run Time', 'Profile checks'],
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'SQLite', 'MCP'],
    url: 'https://omnibid.ghulam-mustafa.com',
    image: '/projects/omnibid.jpg',
  },
  {
    slug: 'borderless-ai',
    title: 'Borderless AI Copilot',
    category: 'Generative AI · RAG',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/borderless-ai',
    problem: (
      <div className="flex flex-col gap-4">
        <p>Someone comparing visa routes needs to see what counts toward a score, which requirements they might miss and where to check the official guidance.</p>
      </div>
    ),
    solution: (
      <div className="flex flex-col gap-4">
        <p>I built Borderless AI with two separate parts. A <strong>rules engine</strong> calculates points. A <strong>retrieval-augmented chatbot</strong> helps users explore the guidance.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Scoring.</strong> Code applies the points rules for routes such as Canada’s Express Entry and Germany’s Chancenkarte.</li>
          <li><strong>Source lookup.</strong> I use pgvector on Neon to retrieve relevant passages from sources including <code>.gov</code> and <code>.gc.ca</code> sites for follow-up questions.</li>
          <li><strong>What-if scenarios.</strong> Users can change a language test result and see how the score changes.</li>
        </ul>
        <div className="mt-4 p-4 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border-default)]">
          <p className="font-mono text-xs text-[var(--color-text-muted)] mb-3">ARCHITECTURE: Hybrid Scoring & RAG</p>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> User Profile Input</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> <strong>Deterministic Engine</strong> (Exact points calculated)</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Neon pgvector retrieves official Gov docs</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> LLM injects context & explains next steps</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">✓</span> Grounded Answer + Simulator Generation</div>
          </div>
        </div>
      </div>
    ),
    result: (
      <div className="flex flex-col gap-4">
        <p>I modeled 1,454 visa pathways across 70+ countries. The results are a starting point for research. Applicants still need to check the official rules.</p>
        <p>The Next.js app uses Clerk for sign-in and Stripe for payments.</p>
      </div>
    ),
    shortProblem: "People comparing visa options need to know how each requirement affects their score.",
    shortSolution: "I wrote scoring rules in code and used pgvector to retrieve government guidance for follow-up questions.",
    shortResult: "The planning tool covers 1,454 visa pathways across 70+ countries.",
    metrics: ['1,454 Visa Pathways Modeled', '70+ Countries', 'Deterministic + RAG Hybrid', 'Full SaaS Architecture'],
    stack: ['Next.js 14', 'Neon (pgvector)', 'Clerk', 'Stripe', 'OpenAI'],
    url: 'https://borderless.ghulam-mustafa.com',
    image: '/projects/borderless.jpg',
  },
  {
    slug: 'lumida-wealth',
    title: 'Lumida Wealth Investor Platform',
    category: 'AI + Fintech SaaS',
    track: 'client',
    showOnHomepage: true,
    problem:
      'Investors needed to sign in and track their holdings across web, iOS and Android.',
    solution:
      'I built OAuth2 sign-in and real-time portfolio sync, then integrated the OpenAI API to explain portfolio data alongside charts.',
    result:
      'The team released monthly and went 6+ sprints without a rollback. UI bug reports fell 35% after work on responsive layouts and accessibility.',
    metrics: ['0 rollbacks in 6+ sprints', '35% fewer UI bugs', 'Monthly releases'],
    stack: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'OpenAI API', 'OAuth2'],
    url: 'https://apps.apple.com/us/app/lumida-invest/id6753766251',
    image: '/projects/lumida.jpg',
  },
  {
    slug: 'udhaar-book',
    title: 'Udhaar Book Ledger & Payment Flows',
    category: 'B2B Mobile Product',
    track: 'client',
    showOnHomepage: true,
    problem:
      'On slow connections, shopkeepers could lose a session while recording a payment or checking a customer’s credit.',
    solution:
      'I worked on the ledger and payments, helped migrate credit records to WatermelonDB and worked with Firebase sync. I profiled startup in Flipper and tuned Hermes, FlatList and component rendering.',
    result:
      'Startup time fell 40% and session drop-off fell 25%. The team released monthly for three years on an app with over 100,000 active users.',
    metrics: ['100K+ active users', '40% faster load times', '25% drop-off reduction', 'sub-200ms UI response'],
    stack: ['React Native', 'Firebase', 'Hermes', 'Flipper', 'Node.js'],
    url: 'https://play.google.com/store/apps/details?id=com.oscarudhaarapp&hl=en',
    image: '/projects/udhaar.jpg',
  },
  {
    slug: 'unilever-roll',
    title: "Unilever 'Roll' Retail Platform",
    category: 'Enterprise Mobile',
    track: 'client',
    showOnHomepage: true,
    problem:
      'Distributors across Pakistan needed a simpler way to start using Roll and place retail orders.',
    solution:
      'Through Udhaar Book, I worked on onboarding and ordering screens. I added Sentry reporting and error boundaries to help the team diagnose failures.',
    result:
      'Engagement rose 30% on a platform handling thousands of distributor transactions a day.',
    metrics: ['30% engagement growth', 'Sentry monitoring', 'Thousands of daily transactions'],
    stack: ['React Native', 'Sentry', 'Mobile Performance Tuning'],
    url: 'https://play.google.com/store/apps/details?id=com.oscar_unilever_app&hl=en',
    image: '/projects/roll.jpg',
  },
  {
    slug: 'dastgyr',
    title: 'Dastgyr — Retail, warehouse and delivery apps',
    category: 'B2B marketplace',
    track: 'client',
    showOnHomepage: true,
    problem:
      'Retailers, warehouse pickers and drivers relied on the same order data. Slow requests and crashes could interrupt any step.',
    solution:
      'I built the picker app on my own, worked with the team on retailer and driver features, and helped optimize Node.js and PostgreSQL services. I used Crashlytics to identify native module failures.',
    result:
      'The team halved API response times and handled three times the traffic on the same infrastructure. The mobile crash rate fell from 5% to 2%.',
    metrics: ['10K+ daily orders', '50% lower API latency', '3× traffic', 'Crash rate 5%→2%', 'sub-200ms UI'],
    stack: ['Node.js', 'PostgreSQL', 'React Native', 'Crashlytics', 'AWS'],
    url: 'https://play.google.com/store/apps/details?id=com.dstgyr.dastgyr',
    image: '/projects/dastgyr.jpg',
  },
  {
    slug: 'agentic-business-os',
    title: 'Agentic Business OS — Invoice reconciliation',
    category: 'Accounting software',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/agentic_crm',
    problem:
      'Matching bank statements to invoices involves duplicate entries and ambiguous payments. A mistaken match can change a customer’s balance.',
    solution:
      'I built a system where the model suggests a match and code checks that debits equal credits. Matches below 95% confidence go to a person for review. Each customer’s records stay separate.',
    result:
      'The system records reconciliation decisions in an audit log. Automated tests check the accounting rules on each build.',
    shortProblem:
      'An uncertain invoice match needs review before it affects a ledger.',
    shortSolution:
      'I separated model suggestions from accounting checks and routed low-confidence matches to a reviewer.',
    shortResult:
      'The system keeps an audit trail and tests that every posting balances.',
    metrics: ['Balanced ledger entries', 'Review below 95%', 'Multi-Tenant Isolation', 'Immutable Audit Trail'],
    stack: ['TypeScript', 'Node.js', 'Double-Entry Ledger', 'Agentic Workflows', 'GitHub Actions'],
    url: 'https://github.com/GhulamMustufa/agentic_crm',
    image: '/projects/agentic-business-os.jpg',
  },
  {
    slug: 'townshippulse',
    title: 'TownshipPulse — Maintenance reports',
    category: 'Smart Infrastructure · AI Vision',
    track: 'enterprise-rd',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/townshippulse',
    problem:
      'Several residents can report the same issue. Dispatchers need to spot duplicates and prioritize flood risks before sending a contractor.',
    solution:
      'I connected four agents to WhatsApp and web reports. They analyze photos, group reports within 50 meters and check Open-Meteo rainfall against a 30 mm/h threshold. The workflow estimates repairs using JKR rates and compares before-and-after photos.',
    result:
      'In a model of a Malaysian township covering over 9,000 acres, the workflow processed a report in four seconds. Estimated infrastructure costs were under RM 100 per month.',
    metrics: ['4s in simulation', '50m Spatial Deduplication', 'JKR Costing Engine', 'Playwright E2E Suite'],
    stack: ['Next.js', 'TypeScript', 'OpenAI Vision', 'Gemini Flash', 'Neon PostgreSQL', 'Open-Meteo'],
    url: 'https://townshippulse.vercel.app',
    image: '/projects/townshippulse.jpg',
  },
  {
    slug: 'asean-poc-architect',
    title: 'ASEAN POC-Architect — Vendor pilot planning',
    category: 'Enterprise GovTech · Matching Systems',
    track: 'enterprise-rd',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/asean-poc-architect',
    problem:
      'Teams planning a vendor pilot need to spot data residency and policy issues before agreeing on the scope.',
    solution:
      'I built a five-part vendor assessment covering skills, security and data residency, with Singapore ACRA lookups. Reviewers can trace fields to sources, approve drafts and export a 60-day plan with responsibilities.',
    result:
      'The planner produces a PDF that teams can review together. All 28 automated tests passed in the project test run.',
    metrics: ['28/28 Automated Tests', '5 vendor criteria', 'Live data.gov.sg ACRA API', 'PDPA / MAS TRM / RMIT'],
    stack: ['Next.js 16', 'TypeScript', 'Turbopack', 'jsPDF', 'data.gov.sg ACRA API'],
    url: 'https://github.com/GhulamMustufa/asean-poc-architect',
    image: '/projects/asean-poc-architect.jpg',
  },
  {
    slug: 'leadiq-ai',
    title: 'LeadIQ AI — Account research',
    category: 'Distributed AI · B2B SaaS',
    track: 'ai-systems',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/LeadIQ-Platform',
    problem:
      'Sales teams need to distinguish what a company actually says on its website from a model’s estimate of how well it fits.',
    solution:
      'I used Next.js and NestJS in a Turborepo workspace. Redis and BullMQ handle batches in the background. GPT-4o mini extracts facts from pages, and DeepSeek scores each account against those facts.',
    result:
      'Users can keep working while a batch runs. A Stripe credit ledger tracks usage separately from the scoring process.',
    metrics: ['Turborepo + NestJS', 'Redis + BullMQ Queues', 'Dual-Model AI Pipeline', 'Stripe Credit Ledger'],
    stack: ['Next.js 14', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Stripe'],
    url: 'https://github.com/GhulamMustufa/LeadIQ-Platform',
    image: '/projects/leadiq-ai.jpg',
  },
  {
    slug: 'satolearn',
    title: 'Satolearn — Bitcoin Education Platform',
    category: 'EdTech · Web3 · Blockchain',
    track: 'client',
    showOnHomepage: false,
    problem:
      'Students need a place to try Bitcoin development exercises while they follow the course.',
    solution:
      'I worked with the Vaionex team on the React course screens, mentor bookings and an in-browser coding environment.',
    result:
      'The University of Exeter used the platform in its curriculum for more than two years. The team also presented it at the BSV Global Blockchain Convention.',
    metrics: ['University of Exeter curriculum partner', 'Showcased at BSV Global Blockchain Convention', 'In-browser blockchain coding IDE', 'Freemium + mentor marketplace'],
    stack: ['React', 'Node.js', 'Bitcoin SV', 'Blockchain SDK', 'Google Analytics'],
    url: 'https://www.satolearn.com/',
    image: '/projects/satolearn.jpg',
  },
  {
    slug: 'saddar',
    title: 'Saddar — B2B Wholesale Marketplace',
    category: 'B2B E-Commerce · Marketplace',
    track: 'client',
    showOnHomepage: false,
    problem:
      "Retailers in Pakistan needed a way to compare wholesale prices, check suppliers and understand minimum order quantities.",
    solution:
      'I built the Next.js storefront for suppliers and shops across eight product categories. I worked on wholesale prices, minimum order quantities and checkout monitoring with Sentry.',
    result:
      'Shop owners in Karachi, Lahore and Islamabad could browse thousands of products and order from verified suppliers.',
    metrics: ['8+ product categories', 'Up to 30% below retail pricing', '3-day nationwide delivery SLA', 'Sentry-monitored reliability'],
    stack: ['Next.js', 'React', 'TypeScript', 'Sentry', 'SEO Optimisation'],
    url: 'https://www.saddar.com.pk/',
    image: '/projects/saddar.jpg',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    name: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'TailwindCSS', 'Redux', 'Zustand', 'Material UI'],
  },
  {
    name: 'Mobile',
    items: ['React Native (iOS & Android)', 'Expo', 'React Navigation', 'Native Modules', 'Offline-First Architecture', 'Hermes', 'Flipper'],
  },
  {
    name: 'Backend + Databases',
    items: ['Node.js', 'NestJS', 'Express.js', 'Koa.js', 'GraphQL', 'RESTful APIs', 'Prisma ORM', 'JWT', 'OAuth2', 'PostgreSQL', 'MongoDB', 'Firebase', 'Supabase'],
  },
  {
    name: 'Generative AI & SaaS',
    items: ['OpenAI API', 'Function Calling', 'Streaming APIs (SSE)', 'Prompt Engineering', 'LLM Integration', 'RAG', 'pgvector', 'AI Agents', 'LangGraph', 'Model Context Protocol (MCP)', 'Real-time AI dashboards', 'SaaS Architecture'],
  },
  {
    name: 'Cloud, QA & Tools',
    items: ['AWS (EC2, S3, Lambda)', 'Docker', 'GitHub Actions', 'Vercel', 'Fastlane', 'Jest & Cypress', 'System Design', 'WCAG 2.1', 'Sentry', 'Crashlytics', 'Figma', 'Git & Postman'],
  },
]

/* 6 roles — Cloud Coherence and Independent Clients removed to match resume focus */
export const experiences: Experience[] = [
  {
    role: 'Senior Software Engineer (Contract/Consulting)',
    company: 'Early-Stage Startups',
    period: 'Jun 2026 – Present',
    mode: 'Contract / Consulting · Remote',
    highlight: 'Web, mobile and generative AI applications for startup teams',
    outcomes: [
      'Build web and mobile features with React, Next.js, Node.js, NestJS, TypeScript and AWS.',
      'Integrate LLMs into existing products and use retrieval-augmented generation (RAG) for document search.',
      'Work with founders on product priorities, technical decisions and performance issues.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Lumida Wealth',
    period: 'Aug 2025 – Jun 2026',
    mode: 'Remote · Full-time',
    highlight: 'Portfolio management for US investors',
    outcomes: [
      'Built portfolio tracking, real-time sync and OAuth2 sign-in for web, iOS and Android.',
      'Integrated LLM-generated insights through the OpenAI API alongside portfolio charts on investor dashboards.',
      'Worked with QA on monthly releases. The team went 6+ sprints without a production rollback.',
      'Improved layouts across devices and applied WCAG 2.1 accessibility checks. UI bug reports fell 35%.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Udhaar Book',
    period: 'Jun 2022 – Jul 2025',
    mode: 'Full-time',
    highlight: "Ledger and payments app for small businesses in Pakistan",
    outcomes: [
      'Owned ledger, credit and payment flows on an app with over 100,000 active users.',
      'Reduced startup time by 40% using lazy loading, FlatList virtualization, Hermes tuning and memoization. Measured the changes in Flipper.',
      'Helped migrate credit and ledger data to WatermelonDB. Session drop-off on slow connections fell 25%.',
      'Coordinated monthly iOS and Android releases for three years.',
    ],
  },
  {
    role: 'Mobile App Developer',
    company: 'Unilever Pakistan',
    period: 'Aug 2022 – Dec 2024',
    mode: 'Contract via Udhaar Book',
    highlight: "Roll, a retail ordering app for distributors in Pakistan",
    outcomes: [
      'Maintained a mobile app handling thousands of distributor orders a day.',
      'Reworked onboarding and ordering screens. User engagement grew 30%.',
      'Added Sentry reports and error boundaries to help diagnose production issues.',
    ],
  },
  {
    role: 'Full-Stack Engineer',
    company: 'Dastgyr',
    period: 'Jun 2021 – May 2022',
    mode: 'Contract via Inaequo Solutions',
    highlight: 'B2B e-commerce marketplace · 10K+ daily orders · Retailer, picker & driver apps',
    outcomes: [
      'Built the warehouse picker app as the sole developer and contributed features to the retailer and driver apps.',
      'Worked with the backend team to halve API response times. The platform handled three times the traffic without infrastructure changes.',
      'Reduced the mobile crash rate from 5% to 2% by investigating Crashlytics reports and fixing native module errors.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Inaequo Solutions',
    period: 'Jun 2021 – May 2022',
    mode: 'Full-time',
    highlight: 'Web and mobile development for international clients',
    outcomes: [
      'Built React Native interfaces and Node.js services for client products. Engagement increased by 25%.',
      'Worked in sprints with remote teams and shared reusable code across projects.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Quanrio',
    period: 'Nov 2019 – Aug 2020',
    mode: 'Full-time',
    highlight: 'Consumer web and mobile product development',
    outcomes: [
      'Built React and React Native apps used by thousands of people. Redesigned Koa.js and PostgreSQL APIs to improve data processing efficiency by 40%.',
      'Introduced Swagger documentation for APIs and a shared board for tracking sprint work.',
    ],
  },
]

export const aiFocus: AIFocusItem[] = [
  {
    title: 'LLM-assisted invoice matching',
    description:
      'In my accounting project, the model suggests invoice matches. Code checks that the ledger balances, and a reviewer handles uncertain matches.',
    status: 'shipping',
  },
  {
    title: 'Document search with RAG',
    description:
      'For Borderless AI, I use pgvector to find government guidance related to a question. The LLM uses those passages to draft an answer. Separate code calculates the visa points.',
    status: 'active',
  },
  {
    title: 'AI agents for build repairs',
    description:
      'In DevFix, an AI agent reads the build log and proposes a repair. I run the patch in a temporary Docker container and check the build result.',
    status: 'building',
  },
]

export const education: Education[] = [
  {
    institute: 'DHA Suffa University',
    degree: 'B.S. Computer Science',
    years: '2015 – 2020',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'Ghulam showed strong senior-level expertise in React Native and JavaScript. He maintained our code standards, handled edge cases, and ensured the module worked seamlessly with our backend APIs. Professional communication.',
    author: 'Product Lead — Mobile Architecture (Verified Upwork Client)',
    rating: 5.0,
    platform: 'Upwork',
  },
  {
    quote:
      'Fixed critical React/Node issues and improved app performance significantly! Code quality and problem-solving were top-notch. Delivered on time and exceeded expectations.',
    author: 'SaaS Founder — React & Node Optimization (Verified Upwork Client)',
    rating: 5.0,
    platform: 'Upwork',
  },
  {
    quote:
      'Very responsive to communication. Delivery was well within expectations. He made prudent suggestions that improved the app. Quality was excellent.',
    author: 'US Product Client — Web & Mobile Engineering (Verified 5.0 ★)',
    rating: 5.0,
    platform: 'Fiverr',
  },
  {
    quote:
      'After a pleasant previous experience I returned with more work. Delivery was quick and quality was good. Recommend.',
    author: 'Repeat Enterprise Client — UK Technical Delivery (Verified 5.0 ★)',
    rating: 5.0,
    platform: 'Fiverr',
  },
]

export const contactActions: ContactAction[] = [
  { label: 'Email Me', href: 'mailto:hello@ghulam-mustafa.com', icon: Mail },
  { label: 'WhatsApp (MY)', href: 'https://wa.me/60148130908', icon: Phone },
  { label: 'WhatsApp (PK)', href: 'https://wa.me/923087015957', icon: Phone },
  { label: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/ghulam909', icon: ExternalLink },
]

export const contactDetails: ContactDetail[] = [
  {
    label: 'Email',
    value: 'hello@ghulam-mustafa.com',
    href: 'mailto:hello@ghulam-mustafa.com',
    icon: Mail,
  },
  {
    label: 'WhatsApp (MY)',
    value: '+60 14-813 0908',
    href: 'https://wa.me/60148130908',
    icon: Phone,
  },
  {
    label: 'WhatsApp (PK)',
    value: '+92 308-701 5957',
    href: 'https://wa.me/923087015957',
    icon: Phone,
  },
]

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/GhulamMustufa', icon: GitHubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ghulam909', icon: LinkedInIcon },
]

export const services: Service[] = [
  {
    slug: 'saas-web-apps',
    title: 'SaaS & Web Apps',
    description:
      'I build web apps with customer accounts, dashboards and billing, from the first database tables to deployment.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'TypeScript', 'TailwindCSS', 'Prisma', 'Vercel', 'Stripe', 'GraphQL'],
    icon: Monitor,
    showOnHomepage: true,
  },
  {
    slug: 'mobile-apps',
    title: 'Mobile Apps',
    description:
      'I build iOS and Android apps with React Native, including offline storage, push notifications and store releases.',
    tags: ['React Native', 'Expo', 'Firebase', 'iOS', 'Android', 'Hermes', 'WatermelonDB', 'Fastlane', 'Redux', 'Push Notifications'],
    icon: Smartphone,
    showOnHomepage: true,
  },
  {
    slug: 'ai-feature-integration',
    title: 'Generative AI & LLM Integration',
    description:
      'I connect LLMs to your documents and APIs. I use RAG for search and the Model Context Protocol (MCP) to give AI agents access to selected tools.',
    tags: ['OpenAI API', 'GPT-4', 'Node.js', 'Streaming', 'Prompt Engineering', 'LangChain', 'Vercel AI SDK', 'pgvector', 'RAG', 'Function Calling'],
    icon: Sparkles,
    showOnHomepage: true,
  },
  {
    slug: 'api-backend',
    title: 'API & Backend',
    description:
      'I design databases and APIs that web and mobile apps can share and connect them to external services.',
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Firebase', 'REST', 'GraphQL', 'NestJS', 'Docker', 'Prisma', 'Redis'],
    icon: Server,
    showOnHomepage: true,
  },
  // --- SEO Production Pages (Hidden from main homepage grid) ---
  {
    slug: 'react-native-developer',
    title: 'Senior React Native Developer',
    description: 'I build iOS and Android apps with React Native and Expo, including device integrations, offline storage and store submissions.',
    tags: ['React Native', 'Expo', 'iOS', 'Android', 'Mobile Architecture', 'Hermes', 'WatermelonDB', 'Fastlane', 'UI/UX', 'Performance'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'Mobile development from first screen to release',
    capabilities: ['Offline-First Architecture', 'Hermes Engine Optimization', 'Native Modules', 'Over-The-Air (OTA) Updates', 'App Store / Play Store Deployment'],
    caseStudySlugs: ['udhaar-book', 'lumida-wealth'],
    faqs: [
      { question: 'Why choose React Native over Swift/Kotlin?', answer: 'React Native allows for a single codebase to target both iOS and Android simultaneously, cutting development time in half while maintaining near-native performance thanks to the Hermes engine.' },
      { question: 'Can you handle offline capabilities?', answer: 'Yes, I architect offline-first mobile apps using WatermelonDB and Firebase to ensure your users have a seamless experience regardless of network conditions.' },
      { question: 'Do you help with App Store submissions?', answer: 'Absolutely. I handle the entire lifecycle, from development to Fastlane CI/CD automation, and final App Store and Google Play submissions.' }
    ]
  },
  {
    slug: 'nextjs-developer',
    title: 'Next.js Developer',
    description: 'I build searchable public pages and private dashboards, choosing where to render each screen based on what data it needs.',
    tags: ['Next.js', 'App Router', 'React', 'SSR/SSG', 'Vercel', 'TailwindCSS', 'Server Actions', 'SEO', 'TypeScript', 'Prisma'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'Next.js for public pages and signed-in products',
    capabilities: ['App Router Architecture', 'Server Actions', 'SSR & Static Generation', 'SEO & Metadata Optimization', 'Edge Computing'],
    caseStudySlugs: ['saddar', 'lumida-wealth'],
    faqs: [
      { question: 'Why Next.js for my SaaS?', answer: 'Next.js can render public pages on the server and handle signed-in screens in the same project. Whether it fits depends on your routes and data needs.' },
      { question: 'Do you use the new App Router?', answer: 'Yes, I specialize in the Next.js 14/15 App Router paradigm, leveraging Server Components and Server Actions for optimal performance.' },
      { question: 'Can you migrate my React app to Next.js?', answer: 'Yes, I can incrementally or fully migrate standard React single-page applications into structured Next.js architectures to boost performance.' }
    ]
  },
  {
    slug: 'react-developer',
    title: 'Senior React Developer',
    description: 'I build forms, tables and dashboards and investigate unnecessary rendering when a screen feels slow.',
    tags: ['React', 'TypeScript', 'Zustand', 'TailwindCSS', 'Frontend Architecture', 'Redux', 'Storybook', 'Framer Motion', 'React Query', 'Vite'],
    icon: Code,
    showOnHomepage: false,
    metricDrivenHeader: 'React interfaces for everyday work',
    capabilities: ['Component-Driven Design', 'Complex State Management', 'Performance Profiling', 'TailwindCSS Integration', 'Micro-frontends'],
    caseStudySlugs: ['saddar'],
    faqs: [
      { question: 'How do you manage complex application state?', answer: 'I use modern, lightweight solutions like Zustand or React Context for global state, and React Query for server-state synchronization to avoid prop-drilling.' },
      { question: 'How do you ensure UI components are reusable?', answer: 'I build strict, atomic design systems using TailwindCSS and tools like Storybook to ensure components are deeply reusable and maintainable.' }
    ]
  },
  {
    slug: 'node-js-developer',
    title: 'Node.js Backend Engineer',
    description: 'I write TypeScript services for web and mobile clients and move longer jobs out of the request path.',
    tags: ['Node.js', 'Express', 'TypeScript', 'API Design', 'PostgreSQL', 'REST', 'Redis', 'Docker', 'Microservices', 'Jest'],
    icon: Server,
    showOnHomepage: false,
    metricDrivenHeader: 'APIs and background processing',
    capabilities: ['RESTful API Design', 'Authentication & OAuth2', 'Database Architecture', 'WebSocket Real-time Sync', 'Performance Tuning'],
    caseStudySlugs: ['udhaar-book', 'saddar'],
    faqs: [
      { question: 'Is Node.js scalable enough for enterprise?', answer: 'Absolutely. With proper event-loop management, clustering, and asynchronous I/O, Node.js handles massive concurrency efficiently.' },
      { question: 'Do you write tests for the backend?', answer: 'Yes, I implement rigorous unit and integration testing using Jest and Supertest to ensure the API contracts remain stable across deployments.' }
    ]
  },
  {
    slug: 'nestjs-developer',
    title: 'NestJS Developer',
    description: 'I organize NestJS code around product features, separating API handlers, business rules and database access.',
    tags: ['NestJS', 'Node.js', 'TypeScript', 'Microservices', 'GraphQL', 'Prisma', 'PostgreSQL', 'Docker', 'Swagger', 'Dependency Injection'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'A backend your team can change in parts',
    capabilities: ['Dependency Injection', 'Modular Architecture', 'GraphQL & REST Integration', 'DTO Validation', 'Microservices'],
    caseStudySlugs: [],
    faqs: [
      { question: 'Why choose NestJS over Express?', answer: 'NestJS enforces a highly structured, modular architecture using Dependency Injection (similar to Angular or Spring), making large codebases much easier to scale and maintain with multiple developers.' },
      { question: 'Can NestJS integrate with my existing database?', answer: 'Yes, NestJS integrates seamlessly with Prisma, TypeORM, and Mongoose, allowing it to connect to PostgreSQL, MySQL, or MongoDB natively.' }
    ]
  },
  {
    slug: 'full-stack-engineer',
    title: 'Senior Full-Stack Engineer',
    description: 'I can take ownership of a feature across the database, API and web or mobile app.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'System Architecture', 'TypeScript', 'TailwindCSS', 'Prisma', 'Docker', 'AWS'],
    icon: Monitor,
    showOnHomepage: false,
    metricDrivenHeader: 'From database design to the user interface',
    capabilities: ['System Architecture', 'Frontend & Backend Sync', 'Database Design', 'CI/CD Pipelines', 'Product Roadmapping'],
    caseStudySlugs: ['lumida-wealth', 'udhaar-book', 'saddar'],
    faqs: [
      { question: 'Can you handle the entire project lifecycle?', answer: 'Yes, I act as an autonomous engineer capable of taking a product from PRD (Product Requirements Document) to database design, API implementation, frontend development, and deployment.' },
      { question: 'What is your preferred full-stack stack?', answer: 'I specialize in the T3-adjacent stack: Next.js (React), TypeScript, Node.js, and PostgreSQL, often leveraging TailwindCSS and Prisma.' }
    ]
  },
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    description: 'I integrate document search, summaries and data extraction, then test model responses against examples from the product.',
    tags: ['OpenAI API', 'Prompt Engineering', 'AI Agents', 'Vercel AI SDK', 'Streaming', 'LangChain', 'LLMs', 'GPT-4', 'RAG', 'Function Calling'],
    icon: Cpu,
    showOnHomepage: false,
    metricDrivenHeader: 'AI features with testable results',
    capabilities: ['LLM API Integration', 'Prompt Engineering', 'AI Agents', 'Streaming Responses', 'AI UI/UX Design'],
    caseStudySlugs: ['lumida-wealth'],
    faqs: [
      { question: 'How do you prevent AI hallucinations?', answer: 'I utilize strict system prompts, temperature tuning, and function-calling (Structured Outputs) to force the AI to return deterministic, typed JSON rather than free-form text.' },
      { question: 'Can you stream AI responses like ChatGPT?', answer: 'Yes, I implement Server-Sent Events (SSE) and Vercel AI SDK to stream AI tokens directly to the client for a highly responsive UI experience.' }
    ]
  },
  {
    slug: 'llm-engineer',
    title: 'LLM Integration Engineer',
    description: 'I build tools that let a model work with approved data and APIs, with checks before a proposed action runs.',
    tags: ['LLMs', 'Function Calling', 'OpenAI API', 'GPT-4', 'Anthropic', 'Prompt Engineering', 'LangChain', 'Fine-tuning', 'Vector DBs', 'RAG'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'Connecting language models to your software',
    capabilities: ['Function Calling (Tool Use)', 'Context Window Optimization', 'Cost Management', 'Model Fine-tuning', 'Evaluation Pipelines'],
    caseStudySlugs: ['lumida-wealth'],
    faqs: [
      { question: 'Which LLMs do you work with?', answer: 'I primarily integrate OpenAI (GPT-4o), Anthropic (Claude 3.5 Sonnet), and Google (Gemini 1.5 Pro) depending on the specific cost and reasoning requirements of the task.' },
      { question: 'How do you handle rate limits and costs?', answer: 'I implement robust caching mechanisms, exponential backoff for retries, and strategic routing between smaller (cheaper) and larger (smarter) models based on the complexity of the request.' }
    ]
  },
  {
    slug: 'rag-engineer',
    title: 'RAG (Retrieval-Augmented Generation) Engineer',
    description: 'I build document search with embeddings and vector databases so the model can draw on relevant passages.',
    tags: ['RAG', 'Vector Databases', 'Embeddings', 'Pinecone', 'pgvector', 'LangChain', 'OpenAI API', 'Semantic Search', 'Python', 'Node.js'],
    icon: Database,
    showOnHomepage: false,
    metricDrivenHeader: 'Answers linked to source documents',
    capabilities: ['Vector Database Integration (Pinecone, Supabase pgvector)', 'Document Chunking Strategies', 'Embedding Models', 'Semantic Search', 'Hybrid Search'],
    caseStudySlugs: [],
    faqs: [
      { question: 'What is RAG and why do I need it?', answer: 'RAG allows an LLM to accurately answer questions based on your private company documents (like PDFs, Notion docs, or internal wikis) without needing to retrain the model.' },
      { question: 'Which vector database do you use?', answer: 'I typically use Supabase pgvector for unified relational and vector data, or Pinecone for dedicated, highly scalable vector search.' }
    ]
  },
  {
    slug: 'saas-developer',
    title: 'SaaS Architecture Developer',
    description: 'I design how organizations share infrastructure while keeping customer records and access rights separate.',
    tags: ['SaaS', 'Multi-tenant', 'Stripe', 'Next.js', 'PostgreSQL', 'TypeScript', 'Prisma', 'TailwindCSS', 'Vercel', 'Authentication'],
    icon: Cloud,
    showOnHomepage: false,
    metricDrivenHeader: 'Accounts, permissions and billing',
    capabilities: ['Multi-tenant Architecture', 'Stripe Subscriptions', 'OAuth2 & Role-Based Access Control (RBAC)', 'Admin Dashboards', 'Webhooks'],
    caseStudySlugs: ['lumida-wealth', 'saddar'],
    faqs: [
      { question: 'How do you handle user subscriptions?', answer: 'I integrate Stripe Billing to manage complex SaaS tiers, prorations, and webhook events for provisioning and revoking access automatically.' },
      { question: 'Is the data architecture secure for multi-tenant SaaS?', answer: 'I check the current organization before accessing its data and use PostgreSQL row-level policies where appropriate. I test that one tenant cannot read records belonging to another.' }
    ]
  },
  {
    slug: 'hire-react-native-developer',
    title: 'Hire Senior React Native Developer',
    description: 'I can join your mobile team to improve startup time, investigate crashes or build features that work with limited connectivity.',
    tags: ['React Native', 'Hire Developer', 'Freelance', 'iOS', 'Android', 'Mobile Architect'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'React Native for an existing product',
    capabilities: ['End-to-End App Development', 'Offline-First Architectures', 'Performance Audits', 'CI/CD Fastlane Setup'],
    caseStudySlugs: ['udhaar-book', 'lumida-wealth'],
    faqs: [
      { question: 'Are you available for freelance React Native contracts?', answer: 'Yes, I am open to senior consulting and freelance contracts for React Native applications.' },
      { question: 'Can you rescue a failing React Native project?', answer: 'Absolutely. I specialize in performance audits, upgrading legacy React Native versions, and fixing memory leaks in production apps.' }
    ]
  },
  {
    slug: 'ai-saas-developer',
    title: 'AI SaaS Developer',
    description: 'I connect the model to your product, add accounts and billing, and help you evaluate response quality and cost.',
    tags: ['AI SaaS', 'MVP', 'GPT-4', 'Next.js', 'LLM Integration', 'SaaS Developer'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'A first release built around one AI task',
    capabilities: ['AI MVP Development', 'Prompt Orchestration', 'Multi-tenant SaaS', 'Stripe Integration'],
    caseStudySlugs: ['borderless-ai', 'omnibid', 'devfix'],
    faqs: [
      { question: 'Can you build my AI SaaS MVP from scratch?', answer: 'Yes, I can architect the entire SaaS stack—from the Next.js frontend to the AI pipeline and Stripe subscription backend.' },
      { question: 'How do you handle API costs for AI SaaS?', answer: 'I build caching layers and utilize token streaming to ensure your AI features remain cost-effective at scale.' }
    ]
  },
  {
    slug: 'remote-full-stack-engineer',
    title: 'Remote Senior Full Stack Engineer (React & Node)',
    description: 'I work with distributed teams on TypeScript applications, from the React interface to the APIs behind it.',
    tags: ['Remote', 'Full Stack', 'React', 'Node.js', 'TypeScript', 'Senior Engineer'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'Remote work with React and Node.js',
    capabilities: ['Remote Async Communication', 'System Design', 'Frontend & Backend Sync', 'Agile/Scrum Leadership'],
    caseStudySlugs: ['saddar', 'lumida-wealth'],
    faqs: [
      { question: 'Do you work well in remote teams?', answer: 'Yes, I have extensive experience operating completely async, utilizing Slack, Jira, and detailed PR descriptions to maintain high velocity across timezones.' },
      { question: 'What is your primary timezone overlap?', answer: 'While based in Asia, I frequently overlap with EU and US timezones, prioritizing async updates and scheduled syncs.' }
    ]
  }
]
