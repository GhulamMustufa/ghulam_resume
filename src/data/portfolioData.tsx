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
  { value: '40%', label: 'App startup speed — Udhaar Book' },
  { value: '50%', label: 'API latency cut — Dastgyr' },
]

export const keyAchievements: Achievement[] = [
  {
    metric: 'Zero rollbacks',
    statement: 'Delivered optimised investor features on a fast monthly sprint cadence — zero production rollbacks across 6+ consecutive releases on a live high-net-worth investor platform.',
    company: 'Lumida Wealth',
  },
  {
    metric: '100K+ users impacted',
    statement: 'Built and maintained critical ledger, payment, and credit features used daily by 100K+ SMB users — while cutting app startup by 40% through Hermes tuning, FlatList virtualisation, and strategic memoisation.',
    company: 'Udhaar Book',
  },
  {
    metric: '30% more engagement',
    statement: "Grew user engagement on Unilever's nationwide B2B retail app through targeted UX redesigns and onboarding flow optimisation.",
    company: "Unilever 'Roll'",
  },
  {
    metric: 'End-to-end delivery',
    statement: "Acted as a critical individual contributor on Roll — owning full sprint cycles end-to-end and consistently shipping fast, impactful features that kept the platform responsive to distributor demands.",
    company: "Unilever 'Roll'",
  },
  {
    metric: '50% faster APIs',
    statement: 'Contributed to backend optimisations that halved API response times and enabled the platform to handle 3× the order volume with no additional infrastructure.',
    company: 'Dastgyr',
  },
  {
    metric: '5% → 2% crash rate',
    statement: 'Halved mobile crash rate across three React Native apps through Crashlytics monitoring, structured error handling, and native module fixes.',
    company: 'Dastgyr',
  },
]

export const projects: Project[] = [
  {
    slug: 'devfix',
    title: 'DevFix 🛠️',
    category: 'Autonomous AI Agent',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/devfix',
    problem: (
      <div className="flex flex-col gap-4">
        <p>The dreaded <i>&quot;It works on my machine&quot;</i> syndrome. When a developer clones a repository and the build fails due to missing dependencies, cryptic errors, or lockfile mismatches, they spend hours Googling stack traces.</p>
        <p>Existing AI tools like Copilot fail here because they rely purely on text generation, guessing the fix without proving it works. Giving an AI access to run arbitrary bash commands on your host laptop to test its fix is incredibly dangerous.</p>
      </div>
    ),
    solution: (
      <div className="flex flex-col gap-4">
        <p>Built <strong>DevFix</strong>, an open-source agentic workflow available via NPM that detects, diagnoses, and fixes broken environments autonomously.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Self-Verifying Deterministic Layer:</strong> DevFix runs your test suite (<code>npm run build</code>). The agent only completes its task when the environment proves the fix works.</li>
          <li><strong>Isolated Sandboxing:</strong> All AI execution runs inside a secure, ephemeral Docker container to protect the host machine.</li>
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
        <p>Achieved an <strong>80% autonomous recovery rate</strong> on a rigorous 10-case failure benchmark of severely broken environments (dependency clashes, lockfile errors, missing env vars).</p>
        <p>Proved a massive AI thesis: Giving an LLM a massive token context window is useless for debugging local dependencies. Verification is infinitely more important than generation.</p>
      </div>
    ),
    shortProblem: "The dreaded 'It works on my machine' syndrome. Existing AI tools guess fixes instead of verifying them.",
    shortSolution: "Built an open-source agentic workflow that executes fixes in a secure Docker sandbox and actively verifies build success.",
    shortResult: "Achieved an 80% autonomous recovery rate on severely broken local development environments.",
    metrics: ['80% autonomous recovery rate', '10-case rigorous benchmark', 'Docker Sandboxing', 'Self-Verifying Agent'],
    stack: ['TypeScript', 'Node.js', 'Docker', 'OpenAI API', 'Bash/Shell Automation'],
    url: 'https://devfix.ghulam-mustafa.com',
    image: '/projects/devfix.jpg',
  },
  {
    slug: 'omnibid',
    title: 'OmniBid Intelligence Engine',
    category: 'AI Pipeline & SaaS',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/omnibid',
    problem: (
      <div className="flex flex-col gap-4">
        <p>Finding good freelance jobs on platforms like Upwork is exhausting. Many jobs are scams, have insulting budgets, or use legacy technologies. Applying to them wastes hours of time and real money (Connects).</p>
        <p>Standard AI models are prone to hallucination—if a client posts a job without a budget, standard LLMs will confidently guess or invent details instead of flagging missing data.</p>
      </div>
    ),
    solution: (
      <div className="flex flex-col gap-4">
        <p>Built <strong>OmniBid</strong>, an autonomous AI pipeline that ingests job alerts, filters out scams, and drafts hyper-personalized proposals. It operates on a strict rule: <strong>Code enforces boundaries; the AI only reasons.</strong></p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Deterministic Gates:</strong> Code automatically blocks scams and bad budgets before the AI is even called, preventing prompt injection attacks.</li>
          <li><strong>Confidence Calibration:</strong> Forces the AI to output <code>MAYBE</code> and downgrade its confidence score if critical job details are missing.</li>
          <li><strong>Claim Verifier:</strong> Anti-hallucination layer checks every proposed sentence against a frozen snapshot of the freelancer&apos;s real profile.</li>
        </ul>
        <div className="mt-4 p-4 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border-default)]">
          <p className="font-mono text-xs text-[var(--color-text-muted)] mb-3">ARCHITECTURE: Anti-Hallucination Pipeline</p>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Job Alert Ingestion</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> <strong>Deterministic Gates</strong> (Blocks scams/low budgets instantly)</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> LLM Reasoning Engine</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Confidence Calibrator (Downgrades vague jobs)</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">✓</span> Claim Verifier (Strips hallucinations)</div>
          </div>
        </div>
      </div>
    ),
    result: (
      <div className="flex flex-col gap-4">
        <p>Developed a 28-Job &quot;Golden Benchmark Suite&quot; to ruthlessly test the AI against real-world scams and injection attacks.</p>
        <p>Achieved <strong>96.4% decision accuracy on the 28-case suite</strong> (27/28) and <strong>80% on the expanded 125-case eval</strong>, published openly, with a <strong>100% block rate</strong> against prompt injection and scam jobs in the benchmark. Execution time averages 7.9 seconds per job.</p>
      </div>
    ),
    shortProblem: "Finding freelance jobs is exhausting. Many jobs are scams, have bad budgets, and standard LLMs hallucinate missing job details.",
    shortSolution: "Built an autonomous AI pipeline with strict deterministic gates to block scams and an anti-hallucination claim verifier.",
    shortResult: "96.4% on the 28-case suite; 80% on the expanded 125-case eval, published openly, with 100% scam rejection in the benchmark.",
    metrics: ['96.4% (28 Cases)', '80% (125-Case Eval)', '100% Scam Rejection', 'Hallucinations Blocked by Claim Verification'],
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'SQLite', 'MCP'],
    url: 'https://omnibid.ghulam-mustafa.com',
    image: '/projects/omnibid.jpg',
  },
  {
    slug: 'borderless-ai',
    title: 'Borderless AI Copilot',
    category: 'Full-Stack RAG Product',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/borderless-ai',
    problem: (
      <div className="flex flex-col gap-4">
        <p>Immigration rules are overly complex, constantly changing, and vary drastically across 70+ countries. Finding out which visas you qualify for requires hiring expensive lawyers, and most free online assessments are lead-generation scams.</p>
      </div>
    ),
    solution: (
      <div className="flex flex-col gap-4">
        <p>Built an evidence-grounded immigration copilot combining <strong>deterministic eligibility scoring</strong> with <strong>RAG (Retrieval-Augmented Generation)</strong>.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Deterministic Rules Engine:</strong> Calculates exact points for systems like Canada&apos;s Express Entry or Germany&apos;s Chancenkarte based on hardcoded mathematical rules, not AI guesswork.</li>
          <li><strong>RAG Chatbot:</strong> Vectorizes official government documents using Neon pgvector. The AI answers follow-up questions purely based on retrieved, official <code>.gov</code> and <code>.gc.ca</code> sources.</li>
          <li><strong>What-If Simulator:</strong> Allows users to tweak their profile (e.g., increasing English score) and instantly recalculates global visa eligibility.</li>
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
        <p>Modeled 1,454 distinct visa pathways across 70+ countries into a unified mathematical scoring engine; the live checker covers 14 regions.</p>
        <p>Launched a complete B2C SaaS product featuring Stripe monetization, Clerk authentication, and a scalable Next.js 14 architecture.</p>
      </div>
    ),
    shortProblem: "Immigration rules are overly complex, constantly changing, and finding qualified visa pathways often requires expensive legal consultation.",
    shortSolution: "Built a full-stack Next.js product combining deterministic mathematical scoring with a pgvector-powered RAG chatbot.",
    shortResult: "1,454 visa pathways modeled across 70+ countries; live checker covers 14 regions.",
    metrics: ['1,454 Pathways Modeled', '70+ Countries Modeled', 'Live Checker: 14 Regions', 'Deterministic + RAG Hybrid'],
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
      'High-net-worth investors needed reliable portfolio visibility, secure access, and faster decision support across web and mobile.',
    solution:
      'Shipped OAuth2-secured investor workflows, real-time portfolio sync, and LLM-powered insight experiences using OpenAI API across iOS, Android, and web.',
    result:
      'Zero production rollbacks across 6+ consecutive sprints with a consistent monthly release cadence. Reduced UI bug reports by 35% through WCAG 2.1 enforcement.',
    metrics: ['0 rollbacks in 6+ sprints', '35% fewer UI bugs', 'Monthly release cadence'],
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
      'SMB users faced slow app startup and unstable sessions while handling daily credit and payment operations on low-bandwidth networks.',
    solution:
      'Built offline-first sync with Firebase Realtime Database and optimised the React Native runtime via FlatList virtualisation, Hermes engine tuning, and strategic memoisation — profiled with Flipper.',
    result:
      'Delivered a 40% faster startup, 25% drop-off reduction, and consistent monthly releases for 3 years across 100K+ active users.',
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
      'Distributor ordering operations needed reliability and better UX to drive retailer engagement across Pakistan.',
    solution:
      'Maintained and scaled the app with targeted UX redesigns, onboarding optimisations, and Sentry-based proactive error monitoring with structured incident response.',
    result:
      '30% engagement growth and 99.9% uptime across thousands of daily B2B distributor transactions nationwide.',
    metrics: ['30% engagement growth', '99.9% uptime', 'Thousands of daily transactions'],
    stack: ['React Native', 'Sentry', 'Mobile Performance Tuning'],
    url: 'https://play.google.com/store/apps/details?id=com.oscar_unilever_app&hl=en',
    image: '/projects/roll.jpg',
  },
  {
    slug: 'dastgyr',
    title: 'Dastgyr Multi-App Commerce Engine',
    category: 'Operational Commerce Infrastructure',
    track: 'client',
    showOnHomepage: true,
    problem:
      'High-order-volume operations needed faster APIs and stable app performance across retailer, picker, and driver experiences.',
    solution:
      'Built the picker app from scratch as sole developer. Contributed to driver and retailer app features alongside the engineering team. Collaborated on Node.js/PostgreSQL service optimisations and owned Crashlytics crash monitoring across all three apps.',
    result:
      'Cut API latency 50%, scaled 3× traffic with zero infrastructure changes, and reduced crash rate from 5% to 2% — all while processing 10K+ daily orders.',
    metrics: ['10K+ daily orders', '50% faster API response', '3× traffic scaled', 'Crash rate 5%→2%', 'sub-200ms UI'],
    stack: ['Node.js', 'PostgreSQL', 'React Native', 'Crashlytics', 'AWS'],
    url: 'https://play.google.com/store/apps/details?id=com.dstgyr.dastgyr',
    image: '/projects/dastgyr.jpg',
  },
  {
    slug: 'agentic-business-os',
    title: 'Agentic Business OS — Deterministic Ledger',
    category: 'Fintech Infra · Agentic OS',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/agentic_crm',
    problem:
      'Finance and operations teams waste hundreds of hours manually parsing bank statements, reconciling invoices, and catching duplicate entries — yet letting an unconstrained LLM directly mutate financial balances risks silent accounting corruption.',
    solution:
      'Architected a multi-tenant Agentic Business OS enforcing one hard rule: AI suggests, deterministic math decides. LLM extraction proposes invoice matches while strict double-entry code guarantees Debits always equal Credits, routing sub-95% confidence entries to a 1-click human approval inbox.',
    result:
      'Automated end-to-end bank reconciliation and exception triage with strict tenant isolation, immutable audit trails, and CI-verified deterministic financial invariants.',
    shortProblem:
      'Unconstrained LLMs cannot safely mutate accounting ledgers without risking silent balance corruption or multi-tenant leaks.',
    shortSolution:
      'Built a multi-tenant back-office OS pairing LLM extraction with deterministic double-entry math invariants and a <95% confidence human review queue.',
    shortResult:
      'Zero silent balance mutations across automated reconciliation flows, backed by immutable audit logs and CI checks.',
    metrics: ['Debits == Credits Invariant', '<95% Confidence Gate', 'Multi-Tenant Isolation', 'Immutable Audit Trail'],
    stack: ['TypeScript', 'Node.js', 'Double-Entry Ledger', 'Agentic Workflows', 'GitHub Actions'],
    url: 'https://github.com/GhulamMustufa/agentic_crm',
    image: '/projects/agentic-business-os.jpg',
  },
  {
    slug: 'townshippulse',
    title: 'TownshipPulse — Autonomous Ops Copilot',
    category: 'Smart Infrastructure · AI Vision · Prototype Build',
    track: 'enterprise-rd',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/townshippulse',
    problem:
      'Large-scale master-planned townships can face long lags between resident defect reports, duplicate contractor dispatches, and flood-risk escalation across thousands of acres.',
    solution:
      'Built a working prototype of a 4-agent autonomous pipeline ingesting WhatsApp & Web PWA reports: multimodal Vision verifies defects, 50m Haversine clustering merges duplicates, live Open-Meteo radar flags storm risks (>30mm/h), JKR Schedule of Rates estimates repair budgets, and Before/After Vision checks completed work.',
    result:
      'Demonstrated a 4-second autonomous triage pipeline in the prototype, modeled on 9,000+ acre Malaysian township topologies at under RM 100/month infrastructure cost.',
    metrics: ['4s Autonomous Pipeline', '50m Spatial Deduplication', 'JKR Costing Engine', 'Playwright E2E Suite'],
    stack: ['Next.js', 'TypeScript', 'OpenAI Vision', 'Gemini Flash', 'Neon PostgreSQL', 'Open-Meteo'],
    url: 'https://townshippulse.vercel.app',
    image: '/projects/townshippulse.jpg',
  },
  {
    slug: 'asean-poc-architect',
    title: 'ASEAN POC-Architect — Pilot Governance Engine',
    category: 'Enterprise GovTech · Matching Systems',
    track: 'enterprise-rd',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/asean-poc-architect',
    problem:
      'Enterprise innovation teams and regulated banks spend 4–9 months scoping vendor pilots, often discovering PDPA, BNM RMIT, or MAS TRM compliance blockers too late.',
    solution:
      'Built an explainable 5-dimension deterministic vendor matching and pilot-governance engine covering skills, security posture, data residency, and live Singapore ACRA registry checks — enforcing draft/review/approval state transitions, field-level provenance tags, and structured 60-day RACI PDF exports.',
    result:
      'Compressed months of fragmented startup vetting and compliance scoping into deterministic, audit-ready 60-day pilot blueprints backed by 28/28 passing automated tests.',
    metrics: ['28/28 Automated Tests', '5-Dimension Deterministic Match', 'Live data.gov.sg ACRA API', 'PDPA / MAS TRM / RMIT'],
    stack: ['Next.js 16', 'TypeScript', 'Turbopack', 'jsPDF', 'data.gov.sg ACRA API'],
    url: 'https://github.com/GhulamMustufa/asean-poc-architect',
    image: '/projects/asean-poc-architect.jpg',
  },
  {
    slug: 'leadiq-ai',
    title: 'LeadIQ AI — Distributed Revenue Intelligence',
    category: 'Distributed AI · B2B SaaS',
    track: 'ai-systems',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/LeadIQ-Platform',
    problem:
      'B2B outbound teams burn hours manually researching prospect websites and scoring account fit, while naive single-prompt scrapers hit rate limits and hallucinate capabilities.',
    solution:
      'Architected a Turborepo monorepo combining Next.js 14 and NestJS with Redis/BullMQ worker queues and a dual-model pipeline: gpt-4o-mini extracts structured DOM facts while DeepSeek scores strategic opportunity fit against a Stripe-backed credit ledger.',
    result:
      'Concurrent batch prospecting pipeline decoupling scraping, structured fact extraction, and strategic scoring with zero UI blocking and strict billing enforcement.',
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
      'Blockchain engineers are in critical global shortage, yet most learning resources are passive and theory-heavy — disconnected from real development environments and impossible to act on without external tooling.',
    solution:
      'Contributed to the React frontend of an interactive Bitcoin/blockchain learning platform — working alongside the Vaionex engineering team to build and maintain course interfaces, mentor booking flows, and the in-browser coding environment.',
    result:
      'Platform grew into the leading Bitcoin education resource — integrated into the University of Exeter\'s official curriculum for 2+ consecutive years, showcased at BSV Global Blockchain Convention, and backed by Vaionex Corporation with a global developer community.',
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
      "Pakistan's retail supply chain was fragmented across opaque wholesale channels — retailers had no reliable way to verify supplier authenticity, compare prices transparently, or place bulk orders without physically visiting wholesale markets.",
    solution:
      'Built the Next.js storefront for Pakistan\'s largest B2B wholesale marketplace, connecting verified suppliers with retailers across 8+ product categories. Delivered wholesale pricing (up to 30% below retail), flexible MOQs, and a Sentry-monitored checkout experience with 3-day delivery across major cities.',
    result:
      'A high-traffic B2B marketplace serving retail shop owners across Karachi, Lahore, and Islamabad — thousands of SKUs, a verified supplier network, and a performant Next.js frontend handling daily wholesale ordering volume at scale.',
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
    name: 'AI + SaaS',
    items: ['OpenAI API', 'Function Calling', 'Streaming APIs (SSE)', 'Prompt Engineering', 'LLM Integration', 'Real-time AI dashboards', 'SaaS Architecture'],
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
    highlight: 'Architecting web apps, SaaS products, and AI integrations for growth businesses',
    outcomes: [
      'Developing scalable web and mobile solutions using React, Next.js, Node.js, NestJS, TypeScript, and AWS.',
      'Integrating LLMs, RAG workflows, and custom AI APIs into existing product ecosystems.',
      'Partnering with founders and engineering teams on architecture, performance optimization, and product roadmaps.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Lumida Wealth',
    period: 'Aug 2025 – Jun 2026',
    mode: 'Remote · Full-time',
    highlight: 'AI-powered wealth management SaaS · High-net-worth US investor platform',
    outcomes: [
      'Shipped investor-facing features — portfolio tracking, real-time data sync, and OAuth2 authentication — across iOS, Android, and web, collaborating cross-functionally to maintain zero production rollbacks across 6+ consecutive sprints.',
      'Integrated LLM-powered insights and AI-driven data visualisations using OpenAI API, accelerating investor decision workflows and increasing feature adoption.',
      'Contributed to a consistent monthly release cadence through disciplined CI/CD, cross-functional QA, and proactive issue resolution.',
      'Improved UI/UX consistency and responsiveness across devices, reducing UI bug reports by 35% through WCAG 2.1 accessibility enforcement.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Udhaar Book',
    period: 'Jun 2022 – Jul 2025',
    mode: 'Full-time',
    highlight: "Pakistan's #1 digital ledger & B2B payments app · 100K+ active SMB users",
    outcomes: [
      'Owned end-to-end delivery of core ledger, credit management, and digital payment flows serving 100K+ SMBs — directly impacting company revenue and user retention.',
      'Cut app load times by 40% through React Native lazy loading, FlatList virtualisation, Hermes engine tuning, and strategic memoisation — measured via Flipper profiling.',
      'Contributed to a full refactor of the app\'s data layer to WatermelonDB, migrating core ledger and credit flows to improve offline reliability and reduce session drop-off by 25% for users on low-bandwidth mobile networks.',
      'Drove a consistent monthly release cadence across iOS and Android for 3 years, improving customer retention quarter-over-quarter.',
    ],
  },
  {
    role: 'Mobile App Developer',
    company: 'Unilever Pakistan',
    period: 'Aug 2022 – Dec 2024',
    mode: 'Contract',
    highlight: "Enterprise B2B retail platform 'Roll' · Pakistan-wide distributor network",
    outcomes: [
      'Maintained and scaled Roll, Unilever\'s mission-critical retail ordering app processing thousands of B2B transactions daily across Pakistan\'s distributor network.',
      'Increased user engagement by 30% through targeted UX redesigns, onboarding flow optimisation, and performance-focused feature rollouts.',
      'Sustained 99.9% app uptime via Sentry-based error monitoring, proactive error boundary implementation, and a structured incident response process.',
    ],
  },
  {
    role: 'Full-Stack Engineer',
    company: 'Dastgyr',
    period: 'Jun 2021 – May 2022',
    mode: 'Contract',
    highlight: 'B2B e-commerce marketplace · 10K+ daily orders · Retailer, picker & driver apps',
    outcomes: [
      'Built the picker app from scratch as sole developer; contributed to retailer and driver app features alongside the engineering team — collectively processing 10K+ daily orders with sub-200ms UI response times.',
      'Collaborated on optimising Node.js and PostgreSQL backend services, contributing to a 50% reduction in API response times and enabling 3× traffic growth without infrastructure changes.',
      'Reduced mobile crash rate from 5% to 2% by integrating Crashlytics, implementing structured error handling, and resolving critical native module issues.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Inaequo Solutions',
    period: 'Jun 2021 – May 2022',
    mode: 'Full-time',
    highlight: 'International client-facing product delivery',
    outcomes: [
      'Delivered React Native and Node.js solutions across multiple international client engagements, building interactive UIs that drove a 25% increase in user engagement.',
      'Operated in Agile sprints with cross-functional, globally distributed teams — improving code reusability and consistently meeting delivery milestones.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Quanrio',
    period: 'Nov 2019 – Aug 2020',
    mode: 'Full-time',
    highlight: 'Consumer web and mobile product development',
    outcomes: [
      'Built and deployed React and React Native applications used by thousands of users; improved backend data processing efficiency by 40% via Koa.js and PostgreSQL API redesign.',
      'Introduced Swagger API documentation and sprint tracking workflows, significantly reducing cross-team integration overhead.',
    ],
  },
]

export const aiFocus: AIFocusItem[] = [
  {
    title: 'AI Product Engineering',
    description:
      'Building production-ready, autonomous AI pipelines and RAG workflows. Focused on deterministic gating, anti-hallucination layers, and verifiable outputs rather than thin API wrappers.',
    status: 'shipping',
  },
  {
    title: 'SaaS Architecture & Integration',
    description:
      'Integrating LLMs deeply into Next.js and Node.js ecosystems. Architecting data sync, vector databases (pgvector), and seamless client-side streaming for B2B and B2C products.',
    status: 'active',
  },
  {
    title: 'Agentic Workflows',
    description:
      'Developing tools and systems that allow AI agents to safely execute code, self-verify results, and automate complex developer workflows within sandboxed environments.',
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
      'Full-stack web products — dashboards, multi-tenant SaaS, and landing pages built to ship fast and scale further.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'TypeScript', 'TailwindCSS', 'Prisma', 'Vercel', 'Stripe', 'GraphQL'],
    icon: Monitor,
    showOnHomepage: true,
  },
  {
    slug: 'mobile-apps',
    title: 'Mobile Apps',
    description:
      'Cross-platform iOS & Android apps in React Native. Production-grade UX, offline support, and App Store delivery.',
    tags: ['React Native', 'Expo', 'Firebase', 'iOS', 'Android', 'Hermes', 'WatermelonDB', 'Fastlane', 'Redux', 'Push Notifications'],
    icon: Smartphone,
    showOnHomepage: true,
  },
  {
    slug: 'ai-feature-integration',
    title: 'AI Feature Integration',
    description:
      'Add LLM-powered capabilities to your product — chat interfaces, document summarisation, data extraction, and AI workflows.',
    tags: ['OpenAI API', 'GPT-4', 'Node.js', 'Streaming', 'Prompt Engineering', 'LangChain', 'Vercel AI SDK', 'pgvector', 'RAG', 'Function Calling'],
    icon: Sparkles,
    showOnHomepage: true,
  },
  {
    slug: 'api-backend',
    title: 'API & Backend',
    description:
      'REST APIs, third-party integrations, database design, and backend architecture for web and mobile products.',
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Firebase', 'REST', 'GraphQL', 'NestJS', 'Docker', 'Prisma', 'Redis'],
    icon: Server,
    showOnHomepage: true,
  },
  // --- SEO Production Pages (Hidden from main homepage grid) ---
  {
    slug: 'react-native-developer',
    title: 'Senior React Native Developer',
    description: 'Cross-platform mobile apps for iOS and Android built with React Native and Expo.',
    tags: ['React Native', 'Expo', 'iOS', 'Android', 'Mobile Architecture', 'Hermes', 'WatermelonDB', 'Fastlane', 'UI/UX', 'Performance'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'Shipped high-performance mobile apps for 100K+ users.',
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
    title: 'Next.js Expert Developer',
    description: 'Scalable, SEO-optimised web applications and SaaS platforms built on Next.js.',
    tags: ['Next.js', 'App Router', 'React', 'SSR/SSG', 'Vercel', 'TailwindCSS', 'Server Actions', 'SEO', 'TypeScript', 'Prisma'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'Architecting fast, high-conversion Next.js applications.',
    capabilities: ['App Router Architecture', 'Server Actions', 'SSR & Static Generation', 'SEO & Metadata Optimization', 'Edge Computing'],
    caseStudySlugs: ['saddar', 'lumida-wealth'],
    faqs: [
      { question: 'Why Next.js for my SaaS?', answer: 'Next.js provides Server-Side Rendering (SSR) out of the box, ensuring lightning-fast initial load times and perfect SEO indexing, which is critical for customer acquisition.' },
      { question: 'Do you use the new App Router?', answer: 'Yes, I specialize in the Next.js 14/15 App Router paradigm, leveraging Server Components and Server Actions for optimal performance.' },
      { question: 'Can you migrate my React app to Next.js?', answer: 'Yes, I can incrementally or fully migrate standard React single-page applications into structured Next.js architectures to boost performance.' }
    ]
  },
  {
    slug: 'react-developer',
    title: 'Senior React Developer',
    description: 'Interactive, state-driven frontends engineered for performance and scalability.',
    tags: ['React', 'TypeScript', 'Zustand', 'TailwindCSS', 'Frontend Architecture', 'Redux', 'Storybook', 'Framer Motion', 'React Query', 'Vite'],
    icon: Code,
    showOnHomepage: false,
    metricDrivenHeader: 'Delivering responsive, modern React architectures.',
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
    description: 'High-throughput APIs and microservices powered by Node.js and TypeScript.',
    tags: ['Node.js', 'Express', 'TypeScript', 'API Design', 'PostgreSQL', 'REST', 'Redis', 'Docker', 'Microservices', 'Jest'],
    icon: Server,
    showOnHomepage: false,
    metricDrivenHeader: 'Building scalable Node.js backends that handle serious traffic.',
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
    description: 'Enterprise-grade Node.js architectures utilizing NestJS for structure and scale.',
    tags: ['NestJS', 'Node.js', 'TypeScript', 'Microservices', 'GraphQL', 'Prisma', 'PostgreSQL', 'Docker', 'Swagger', 'Dependency Injection'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'Architecting robust, enterprise-grade NestJS backends.',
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
    description: 'End-to-end web and mobile product development from database to UI.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'System Architecture', 'TypeScript', 'TailwindCSS', 'Prisma', 'Docker', 'AWS'],
    icon: Monitor,
    showOnHomepage: false,
    metricDrivenHeader: 'Shipping complete products from database schema to UI.',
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
    description: 'Integrating LLMs, prompt engineering, and intelligent features into SaaS products.',
    tags: ['OpenAI API', 'Prompt Engineering', 'AI Agents', 'Vercel AI SDK', 'Streaming', 'LangChain', 'LLMs', 'GPT-4', 'RAG', 'Function Calling'],
    icon: Cpu,
    showOnHomepage: false,
    metricDrivenHeader: 'Injecting production-ready AI into real-world applications.',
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
    description: 'Specialized in connecting Large Language Models to proprietary business logic.',
    tags: ['LLMs', 'Function Calling', 'OpenAI API', 'GPT-4', 'Anthropic', 'Prompt Engineering', 'LangChain', 'Fine-Tuning Evaluation', 'Vector DBs', 'RAG'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'Bridging Large Language Models with business workflows.',
    capabilities: ['Function Calling (Tool Use)', 'Context Window Optimization', 'Cost Management', 'Fine-Tuning Evaluation (RAG First)', 'Evaluation Pipelines'],
    caseStudySlugs: ['lumida-wealth'],
    faqs: [
      { question: 'Which LLMs do you work with?', answer: 'I primarily integrate OpenAI (GPT-4o), Anthropic (Claude 3.5 Sonnet), and Google (Gemini 1.5 Pro) depending on the specific cost and reasoning requirements of the task.' },
      { question: 'How do you handle rate limits and costs?', answer: 'I implement robust caching mechanisms, exponential backoff for retries, and strategic routing between smaller (cheaper) and larger (smarter) models based on the complexity of the request.' }
    ]
  },
  {
    slug: 'rag-engineer',
    title: 'RAG (Retrieval-Augmented Generation) Engineer',
    description: 'Building custom AI search and chat systems using vector databases.',
    tags: ['RAG', 'Vector Databases', 'Embeddings', 'Pinecone', 'pgvector', 'LangChain', 'OpenAI API', 'Semantic Search', 'Python', 'Node.js'],
    icon: Database,
    showOnHomepage: false,
    metricDrivenHeader: 'Making AI understand your proprietary data via RAG.',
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
    description: 'Scalable, multi-tenant software-as-a-service application development.',
    tags: ['SaaS', 'Multi-tenant', 'Stripe', 'Next.js', 'PostgreSQL', 'TypeScript', 'Prisma', 'TailwindCSS', 'Vercel', 'Authentication'],
    icon: Cloud,
    showOnHomepage: false,
    metricDrivenHeader: 'Architecting multi-tenant SaaS platforms built for scale.',
    capabilities: ['Multi-tenant Architecture', 'Stripe Subscriptions', 'OAuth2 & Role-Based Access Control (RBAC)', 'Admin Dashboards', 'Webhooks'],
    caseStudySlugs: ['lumida-wealth', 'saddar'],
    faqs: [
      { question: 'How do you handle user subscriptions?', answer: 'I integrate Stripe Billing to manage complex SaaS tiers, prorations, and webhook events for provisioning and revoking access automatically.' },
      { question: 'Is the data architecture secure for multi-tenant SaaS?', answer: 'Yes, I implement strict Row-Level Security (RLS) in PostgreSQL or application-level tenant isolation to guarantee cross-tenant data privacy.' }
    ]
  },
  {
    slug: 'hire-react-native-developer',
    title: 'Hire Senior React Native Developer',
    description: 'Looking to hire a Senior React Native Developer? I architect offline-first, high-performance iOS and Android apps.',
    tags: ['React Native', 'Hire Developer', 'Freelance', 'iOS', 'Android', 'Mobile Architect'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'Hire a React Native developer who ships production apps.',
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
    description: 'Build AI-powered SaaS MVPs and scale them to production with a specialized AI SaaS developer.',
    tags: ['AI SaaS', 'MVP', 'GPT-4', 'Next.js', 'LLM Integration', 'SaaS Developer'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'Turn your AI SaaS vision into a scalable production product.',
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
    description: 'Hire a remote Senior Full Stack Engineer specializing in React, Node.js, and TypeScript architectures.',
    tags: ['Remote', 'Full Stack', 'React', 'Node.js', 'TypeScript', 'Senior Engineer'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'A highly autonomous remote Senior Full Stack Engineer.',
    capabilities: ['Remote Async Communication', 'System Design', 'Frontend & Backend Sync', 'Agile/Scrum Leadership'],
    caseStudySlugs: ['saddar', 'lumida-wealth'],
    faqs: [
      { question: 'Do you work well in remote teams?', answer: 'Yes, I have extensive experience operating completely async, utilizing Slack, Jira, and detailed PR descriptions to maintain high velocity across timezones.' },
      { question: 'What is your primary timezone overlap?', answer: 'While based in Asia, I frequently overlap with EU and US timezones, prioritizing async updates and scheduled syncs.' }
    ]
  }
]
