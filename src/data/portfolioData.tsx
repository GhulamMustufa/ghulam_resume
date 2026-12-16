import { Mail, Phone, ExternalLink, Monitor, Smartphone, Workflow, Server } from 'lucide-react'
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
    statement: 'Shipped investor features on a monthly cadence at Lumida Wealth — zero rollbacks across 6+ releases.',
    company: 'Lumida Wealth',
  },
  {
    metric: '100K+ users impacted',
    statement: 'Built ledger, payment and credit features used daily by 100K+ small businesses, and cut app startup 40% with Hermes tuning and list virtualisation.',
    company: 'Udhaar Book',
  },
  {
    metric: '30% more engagement',
    statement: "Grew user engagement on Unilever's nationwide B2B retail app through targeted UX redesigns and onboarding flow optimisation.",
    company: "Unilever 'Roll'",
  },
  {
    metric: 'End-to-end delivery',
    statement: "Owned full sprint cycles on Roll, shipping the features distributors actually asked for.",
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
    title: 'DevFix',
    category: 'AI code-fix tool',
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
        <p>I built <strong>DevFix</strong>, an open-source tool on NPM that finds why a fresh clone will not build, proposes a fix, and proves it in a sandbox before touching your machine.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>It checks its own work:</strong> DevFix runs your test suite (<code>npm run build</code>). The agent only completes its task when the environment proves the fix works.</li>
          <li><strong>Isolated Sandboxing:</strong> All AI execution runs inside a secure, ephemeral Docker container to protect the host machine.</li>
        </ul>
        <div className="mt-4 p-4 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border-default)]">
          <p className="font-mono text-xs text-[var(--color-text-muted)] mb-3">How it works: sandboxed verification loop</p>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> User runs <code>devfix fix .</code></div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Spins up ephemeral Docker sandbox</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Agent loop patches files & runs shell</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">↻</span> Plain code checks the build passes</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">✓</span> Fix extracted to host machine</div>
          </div>
        </div>
      </div>
    ),
    result: (
      <div className="flex flex-col gap-4">
        <p>It recovered <strong>8 of 10</strong> deliberately broken environments in my benchmark (dependency clashes, lockfile errors, missing env vars).</p>
        <p>Lesson I took from it: a bigger context window does not debug your laptop. Checking the fix matters more than generating it.</p>
      </div>
    ),
    shortProblem: "The dreaded 'It works on my machine' syndrome. Existing AI tools guess fixes instead of verifying them.",
    shortSolution: "Open-source tool that tries fixes in a Docker sandbox and only keeps the ones that make the build pass.",
    shortResult: "Recovered 8 of 10 deliberately broken environments in my benchmark.",
    metrics: ['8/10 broken envs recovered', '10-case benchmark', 'Docker sandbox', 'Checks its own fixes'],
    stack: ['TypeScript', 'Node.js', 'Docker', 'OpenAI API', 'Bash/Shell Automation'],
    url: 'https://devfix.ghulam-mustafa.com',
    image: '/projects/devfix.jpg',
  },
  {
    slug: 'omnibid',
    title: 'OmniBid',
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
        <p>I built <strong>OmniBid</strong> to read job alerts, filter the scams, and draft proposals. One rule runs the whole thing: <strong>code sets the boundaries, the AI only reasons inside them.</strong></p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Filters before the model:</strong> plain code blocks scams and bad budgets before the AI is even called, which also stops prompt injection.</li>
          <li><strong>Confidence Calibration:</strong> Forces the AI to output <code>MAYBE</code> and downgrade its confidence score if critical job details are missing.</li>
          <li><strong>Claim Verifier:</strong> Anti-hallucination layer checks every proposed sentence against a frozen snapshot of the freelancer&apos;s real profile.</li>
        </ul>
        <div className="mt-4 p-4 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border-default)]">
          <p className="font-mono text-xs text-[var(--color-text-muted)] mb-3">How it works: anti-hallucination pipeline</p>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Job Alert Ingestion</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Code filters (scams and low budgets blocked first)</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> LLM reasoning</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Confidence Calibrator (Downgrades vague jobs)</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">✓</span> Claim Verifier (Strips hallucinations)</div>
          </div>
        </div>
      </div>
    ),
    result: (
      <div className="flex flex-col gap-4">
        <p>I built a 28-job test suite of real scams and injection attempts, then grew it to 125 cases when the first number looked too good.</p>
        <p>Achieved <strong>96.4% decision accuracy on the 28-case suite</strong> (27/28) and <strong>80% on the expanded 125-case eval</strong>, published openly, with a <strong>100% block rate</strong> against prompt injection and scam jobs in the benchmark. Execution time averages 7.9 seconds per job.</p>
      </div>
    ),
    shortProblem: "Finding freelance jobs is exhausting. Many jobs are scams, have bad budgets, and standard LLMs hallucinate missing job details.",
    shortSolution: "Pipeline with code filters for scams and a claim checker that strips anything the profile cannot back up.",
    shortResult: "96.4% on the 28-case suite; 80% on the expanded 125-case eval, published openly, with 100% scam rejection in the benchmark.",
    metrics: ['96.4% (28 Cases)', '80% (125-Case Eval)', '100% Scam Rejection', 'Hallucinations Blocked by Claim Verification'],
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'SQLite', 'MCP'],
    url: 'https://omnibid.ghulam-mustafa.com',
    image: '/projects/omnibid.jpg',
  },
  {
    slug: 'borderless-ai',
    title: 'Borderless AI',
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
        <p>I built Borderless AI because visa rules are a maze: <strong>points calculated by plain rules in code</strong>, plus <strong>RAG search over official government documents</strong> for the follow-up questions.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Points by code, not by model:</strong> Express Entry and Chancenkarte scores are calculated from the published rules. The AI never guesses a number.</li>
          <li><strong>RAG Chatbot:</strong> Vectorizes official government documents using Neon pgvector. The AI answers follow-up questions purely based on retrieved, official <code>.gov</code> and <code>.gc.ca</code> sources.</li>
          <li><strong>What-If Simulator:</strong> Allows users to tweak their profile (e.g., increasing English score) and instantly recalculates global visa eligibility.</li>
        </ul>
        <div className="mt-4 p-4 rounded-lg bg-[var(--color-bg-subtle)] border border-[var(--color-border-default)]">
          <p className="font-mono text-xs text-[var(--color-text-muted)] mb-3">How it works: rules + RAG</p>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> User Profile Input</div>
            <div className="flex items-center gap-2"><span className="text-[var(--color-accent-blue-text)]">→</span> Rules in code (exact points calculated)</div>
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
        <p>It is live as a real product: Stripe payments, Clerk auth, Next.js. The checker covers 14 regions today.</p>
      </div>
    ),
    shortProblem: "Immigration rules are overly complex, constantly changing, and finding qualified visa pathways often requires expensive legal consultation.",
    shortSolution: "Next.js product: eligibility points from code, answers from pgvector search over official documents.",
    shortResult: "1,454 visa pathways modeled across 70+ countries; live checker covers 14 regions.",
    metrics: ['1,454 Pathways Modeled', '70+ Countries Modeled', 'Live Checker: 14 Regions', 'Rules in code + RAG'],
    stack: ['Next.js 14', 'Neon (pgvector)', 'Clerk', 'Stripe', 'OpenAI'],
    url: 'https://borderless.ghulam-mustafa.com',
    image: '/projects/borderless.jpg',
  },
  {
    slug: 'lumida-wealth',
    title: 'Lumida Wealth',
    category: 'AI + Fintech SaaS',
    track: 'client',
    showOnHomepage: true,
    problem:
      'Investors needed portfolio numbers they could trust, on web and mobile, with AI insights that did not invent figures.',
    solution:
      'I shipped OAuth2-secured investor flows, real-time portfolio sync and OpenAI-powered insights across iOS, Android and web.',
    result:
      'Zero production rollbacks across 6+ consecutive sprints with a consistent monthly release cadence. Reduced UI bug reports by 35% through WCAG 2.1 enforcement.',
    metrics: ['0 rollbacks in 6+ sprints', '35% fewer UI bugs', 'Monthly release cadence'],
    stack: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'OpenAI API', 'OAuth2'],
    url: 'https://apps.apple.com/us/app/lumida-invest/id6753766251',
    image: '/projects/lumida.jpg',
  },
  {
    slug: 'udhaar-book',
    title: 'Udhaar Book',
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
    title: "Unilever Roll",
    category: 'Retail ordering app',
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
    title: 'Dastgyr',
    category: 'B2B commerce, three apps',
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
    title: 'Agentic Business OS',
    category: 'Fintech · AI + ledger checks',
    track: 'ai-systems',
    showOnHomepage: true,
    repoUrl: 'https://github.com/GhulamMustufa/agentic_crm',
    problem:
      'Finance and operations teams waste hundreds of hours manually parsing bank statements, reconciling invoices, and catching duplicate entries — yet letting an unconstrained LLM directly mutate financial balances risks silent accounting corruption.',
    solution:
      'I built it around one hard rule: the AI suggests, the maths decides. The model proposes invoice matches; double-entry code guarantees debits equal credits; anything under 95% confidence waits in a human approval inbox.',
    result:
      'Bank reconciliation and exception triage run automatically, with tenants kept separate, an audit trail for every entry, and the money rules checked in CI.',
    shortProblem:
      'Unconstrained LLMs cannot safely mutate accounting ledgers without risking silent balance corruption or multi-tenant leaks.',
    shortSolution:
      'LLM extraction for reading statements, double-entry maths in code for the money, humans for anything under 95% confidence.',
    shortResult:
      'Zero silent balance mutations across automated reconciliation flows, backed by immutable audit logs and CI checks.',
    metrics: ['Debits == Credits Invariant', '<95% Confidence Gate', 'Multi-Tenant Isolation', 'Immutable Audit Trail'],
    stack: ['TypeScript', 'Node.js', 'Double-Entry Ledger', 'AI Workflows', 'GitHub Actions'],
    url: 'https://github.com/GhulamMustufa/agentic_crm',
    image: '/projects/agentic-business-os.jpg',
  },
  {
    slug: 'townshippulse',
    title: 'TownshipPulse',
    category: 'AI vision · Prototype build',
    track: 'enterprise-rd',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/townshippulse',
    problem:
      'Large-scale master-planned townships can face long lags between resident defect reports, duplicate contractor dispatches, and flood-risk escalation across thousands of acres.',
    solution:
      'A working prototype: residents report defects on WhatsApp or web, Vision checks the photo, duplicates within 50m merge into one job, Open-Meteo flags storm risk, and JKR rates estimate the repair budget. A human still approves dispatch.',
    result:
      'Prototype triage runs in about 4 seconds, modelled on 9,000+ acre Malaysian townships, at under RM 100/month of infrastructure.',
    metrics: ['~4s triage in prototype', '50m duplicate merging', 'JKR-rate cost estimates', 'Playwright E2E tests'],
    stack: ['Next.js', 'TypeScript', 'OpenAI Vision', 'Gemini Flash', 'Neon PostgreSQL', 'Open-Meteo'],
    url: 'https://townshippulse.vercel.app',
    image: '/projects/townshippulse.jpg',
  },
  {
    slug: 'asean-poc-architect',
    title: 'ASEAN POC-Architect',
    category: 'Vendor matching · Prototype build',
    track: 'enterprise-rd',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/asean-poc-architect',
    problem:
      'Enterprise innovation teams and regulated banks spend 4–9 months scoping vendor pilots, often discovering PDPA, BNM RMIT, or MAS TRM compliance blockers too late.',
    solution:
      'I built a vendor-matching prototype that scores five things — skills, security, data residency and more — checks Singapore\'s ACRA registry live, and forces every pilot through draft, review and approval before a 60-day plan is exported.',
    result:
      'Months of vendor vetting compressed into a 60-day pilot plan you can audit, backed by 28/28 passing tests.',
    metrics: ['28/28 tests passing', '5-dimension scoring', 'Live ACRA registry checks', 'PDPA / MAS TRM / RMIT'],
    stack: ['Next.js 16', 'TypeScript', 'Turbopack', 'jsPDF', 'data.gov.sg ACRA API'],
    url: 'https://github.com/GhulamMustufa/asean-poc-architect',
    image: '/projects/asean-poc-architect.jpg',
  },
  {
    slug: 'leadiq-ai',
    title: 'LeadIQ AI',
    category: 'B2B lead research · Queues',
    track: 'ai-systems',
    showOnHomepage: false,
    repoUrl: 'https://github.com/GhulamMustufa/LeadIQ-Platform',
    problem:
      'B2B outbound teams burn hours manually researching prospect websites and scoring account fit, while naive single-prompt scrapers hit rate limits and hallucinate capabilities.',
    solution:
      'A Turborepo monorepo: Next.js front end, NestJS API, Redis/BullMQ workers. A cheap model extracts facts from prospect sites; a second model scores fit; Stripe credits meter the usage.',
    result:
      'Batch prospecting runs in the background — scraping, extraction and scoring in separate queues — so the UI never blocks and billing stays exact.',
    metrics: ['Turborepo + NestJS', 'Redis + BullMQ Queues', 'Dual-Model AI Pipeline', 'Stripe Credit Ledger'],
    stack: ['Next.js 14', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Stripe'],
    url: 'https://github.com/GhulamMustufa/LeadIQ-Platform',
    image: '/projects/leadiq-ai.jpg',
  },
  {
    slug: 'satolearn',
    title: 'Satolearn',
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
    title: 'Saddar',
    category: 'B2B E-Commerce · Marketplace',
    track: 'client',
    showOnHomepage: false,
    problem:
      "Pakistan's retail supply chain was fragmented across opaque wholesale channels — retailers had no reliable way to verify supplier authenticity, compare prices transparently, or place bulk orders without physically visiting wholesale markets.",
    solution:
      'I built the Next.js storefront for a B2B wholesale marketplace in Pakistan: verified suppliers, 8+ categories, wholesale pricing up to 30% below retail, Sentry-monitored checkout, 3-day delivery in major cities.',
    result:
      'Retailers in Karachi, Lahore and Islamabad order daily through it — thousands of SKUs from verified suppliers.',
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
    name: 'AI Engineering — LLM, RAG, Agents',
    items: ['LLM Integration', 'AI Agents & Agentic Workflows', 'RAG (pgvector)', 'OpenAI API', 'Gemini', 'Function Calling', 'Guardrails & Evals', 'Human Approval', 'Streaming APIs (SSE)', 'Prompt Engineering', 'SaaS Architecture'],
  },
  {
    name: 'Cloud, QA & Tools',
    items: ['AWS (EC2, S3, Lambda)', 'Docker', 'GitHub Actions', 'Vercel', 'Fastlane', 'Jest & Cypress', 'System Design', 'WCAG 2.1', 'Sentry', 'Crashlytics', 'Figma', 'Git & Postman'],
  },
]

/* 6 roles — Cloud Coherence and Independent Clients removed to match resume focus */
export const experiences: Experience[] = [
  {
    role: 'Founder & Lead Engineer',
    company: 'GM Labs (founder-led studio)',
    period: 'Jun 2026 – Present',
    mode: 'Founder-led · Remote',
    highlight: 'My studio: AI pilots and product builds for founders',
    outcomes: [
      'Building web and mobile products with React, Next.js, Node.js, NestJS, TypeScript and AWS.',
      'Adding LLM and RAG features to existing products, with checks and evals.',
      'Working directly with founders on scope, architecture and performance.'
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Lumida Wealth',
    period: 'Aug 2025 – Jun 2026',
    mode: 'Remote · Full-time',
    highlight: 'Investor app and web platform, US wealth firm',
    outcomes: [
      'Shipped investor-facing features — portfolio tracking, real-time data sync, and OAuth2 authentication — across iOS, Android, and web, collaborating cross-functionally to maintain zero production rollbacks across 6+ consecutive sprints.',
      'Built OpenAI-powered insight features and data visualisations investors actually used.',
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
      'Owned ledger, credit and payment flows used by 100K+ small businesses.',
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
    highlight: "Roll, the distributor ordering app used across Pakistan",
    outcomes: [
      'Maintained Roll, Unilever\'s ordering app — thousands of distributor orders a day across Pakistan.',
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
      'Shipped React Native and Node.js work for international clients; one UI rebuild lifted engagement 25%.',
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
    title: 'AI features that survive production',
    description:
      'Most AI demos die on contact with real users. I build the checks around the model — filters, claim verification, evals — so the feature still works in month three. OmniBid and Borderless AI are the public proof.',
    status: 'shipping',
  },
  {
    title: 'AI inside SaaS products',
    description:
      'LLM features inside Next.js and Node products: pgvector search over your data, streaming responses, and cost controls. Shipped at Lumida Wealth, live in Borderless AI.',
    status: 'active',
  },
  {
    title: 'Agents, with a human in the loop',
    description:
      'Agents that do real work — read documents, draft, run code in a sandbox — then stop for approval before anything irreversible. DevFix is the open-source example.',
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
    slug: 'full-stack-saas-mvp-development',
    title: 'SaaS & Web Apps',
    description:
      'Dashboards, multi-tenant SaaS and landing pages. Built to ship in weeks, not quarters.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'TypeScript', 'TailwindCSS', 'Prisma', 'Vercel', 'Stripe', 'GraphQL'],
    icon: Monitor,
    showOnHomepage: true,
  },
  {
    slug: 'react-native-development',
    title: 'Mobile Apps',
    description:
      'iOS and Android from one React Native codebase, offline support included, store delivery handled.',
    tags: ['React Native', 'Expo', 'Firebase', 'iOS', 'Android', 'Hermes', 'WatermelonDB', 'Fastlane', 'Redux', 'Push Notifications'],
    icon: Smartphone,
    showOnHomepage: true,
  },
  {
    slug: 'ai-llm-rag-development',
    title: 'AI Feature Integration',
    description:
      'Chat over your documents, extraction, summarisation — with checks so it does not invent answers.',
    tags: ['OpenAI API', 'GPT-4', 'Node.js', 'Streaming', 'Prompt Engineering', 'LangChain', 'Vercel AI SDK', 'pgvector', 'RAG', 'Function Calling'],
    icon: Workflow,
    showOnHomepage: true,
  },
  {
    slug: 'node-backend-development',
    title: 'API & Backend',
    description:
      'APIs, integrations and database design for web and mobile products. Boring in the good way.',
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Firebase', 'REST', 'GraphQL', 'NestJS', 'Docker', 'Prisma', 'Redis'],
    icon: Server,
    showOnHomepage: true,
  },
  // Phase 3: former thin SEO service pages consolidated into 8 hubs
  // (src/data/seoServices.tsx) with 301 redirects from every old slug.
]
