import { Smartphone, Globe, Server, Workflow, Layers, Cpu, Database, Code } from 'lucide-react'
import { Service } from '@/types/portfolio'
import { legacyServiceRedirects } from '@/data/legacyServiceRedirects'

// Phase 3 (Dec 2026): 51 thin near-duplicate service pages consolidated into
// 8 deep hub pages. Keyword variants are preserved as anchored H2 sections
// (generated from legacyServiceRedirects) and every old slug 301-redirects
// to its hub — search surface kept, thin content removed.

const pilotProcess = [
  { step: 'Fit call + fixed scope', detail: 'A 15-min call to agree one workflow, success criteria and a fixed price before any code is written.' },
  { step: 'Build with guardrails & evals', detail: 'Deterministic checks around the AI: AI suggests, code checks, a human approves. Evals run in CI.' },
  { step: 'Handover + measure', detail: 'Production deploy, documentation, and measured results against the agreed criteria.' },
]

const standardProcess = [
  { step: 'Scope & architecture', detail: 'Requirements, architecture decisions and a fixed-scope plan agreed up front.' },
  { step: 'Build in weekly increments', detail: 'Working software every week with demos, tests and CI — no big-bang reveal.' },
  { step: 'Launch & harden', detail: 'Production deploy, monitoring, performance pass and handover documentation.' },
]

export const serviceHubs: Service[] = [
  {
    slug: 'react-native-development',
    title: 'React Native Development — Senior Engineer for iOS & Android',
    description:
      'Hire a senior React Native developer (Expo, Hermes, offline-first) who shipped mobile apps for 100K+ users at Udhaar Book and 0-rollback releases at Lumida Wealth. Freelance, expert and consultant engagements.',
    tags: ['React Native', 'Expo', 'Hermes', 'Offline-First', 'iOS', 'Android', 'TypeScript', 'Firebase'],
    icon: Smartphone,
    metricDrivenHeader: 'Shipped mobile apps for 100K+ users',
    intro:
      'I am Ghulam Mustafa, a senior React Native engineer with 5+ years shipping production iOS and Android apps from one TypeScript codebase. My mobile work includes Udhaar Book (100K+ users, offline-first sync for low-connectivity markets) and Lumida Wealth (US WealthTech, 0 rollbacks across 6+ sprints). If you need a freelance React Native developer, a performance expert, or a consultant to lead your mobile architecture, this page covers how I work and what it costs to start.',
    proof: [
      { value: '100K+ users', label: 'Udhaar Book mobile app' },
      { value: '0 rollbacks', label: '6+ consecutive sprints, Lumida Wealth' },
      { value: 'Offline-first', label: 'Sync queues, conflict resolution, Hermes' },
    ],
    capabilities: [
      'Cross-platform iOS & Android from one codebase (Expo / bare workflow)',
      'Offline-first architecture: SQLite/WatermelonDB, sync queues, conflict resolution',
      'Hermes performance profiling: JS thread, list rendering, startup time',
      'Native-module integration (Swift/Kotlin bridges) where JS is not enough',
      'Push notifications, deep links, in-app payments, Stripe/Firebase integration',
      'EAS Build/Submit, OTA updates, App Store & Play Store release management',
      'React Native upgrades and legacy (Cordova/Ionic/web) migrations',
      'Code audits for slow, crash-prone or unmaintainable RN codebases',
    ],
    caseStudySlugs: ['udhaar-book', 'lumida-wealth', 'saddar'],
    relatedBlogSlugs: ['offline-first-react-native-hermes-100k-users'],
    process: standardProcess,
    faqs: [
      { question: 'How much does it cost to hire a senior React Native developer?', answer: 'Start with a fixed-scope pilot or audit so price is agreed before work begins. For AI features inside your app, the Safe AI Pilot is 7 days, USD 750–1,500 depending on scope. Larger builds are quoted per milestone after a 15-min fit call.' },
      { question: 'Can you make my existing React Native app faster?', answer: 'Yes. I profile the JS thread, list rendering and startup path with Hermes tooling, fix re-render and memory issues, and measure before/after. Performance work is a common first engagement.' },
      { question: 'Do you build offline-first apps?', answer: 'Yes — Udhaar Book served 100K+ users in low-connectivity markets with offline-first sync. I build local-first storage, optimistic UI and background sync queues with conflict resolution.' },
      { question: 'Expo or bare React Native?', answer: 'Expo (with EAS and custom dev clients) for most products: faster releases and OTA updates. Bare workflow when you need deep native customization. I work in both and will recommend based on your constraints.' },
      { question: 'Can you handle App Store and Play Store publishing?', answer: 'Yes, including certificates, provisioning, store listings, review responses and automated release pipelines.' },
    ],
  },
  {
    slug: 'nextjs-react-development',
    title: 'Next.js & React Development — Senior Frontend / SaaS Engineer',
    description:
      'Freelance Next.js and React developer for SaaS dashboards and SEO-critical web apps: App Router, Server Components, TypeScript, Tailwind. Production work across fintech, retail and logistics.',
    tags: ['Next.js', 'React', 'TypeScript', 'App Router', 'TailwindCSS', 'SSR/SSG', 'Vercel', 'SEO'],
    icon: Globe,
    metricDrivenHeader: 'Fast, SEO-ready Next.js SaaS frontends',
    intro:
      'I build Next.js and React frontends for SaaS products where speed and search visibility decide revenue: App Router architecture, Server Components, streaming, and metadata done properly. My production background spans US WealthTech (Lumida Wealth), B2B fintech at 100K+ users (Udhaar Book), enterprise retail (Unilever) and logistics (Dastgyr). Hire me as a freelance Next.js developer, a React frontend engineer, or a performance consultant for an existing app.',
    proof: [
      { value: '0 rollbacks', label: '6+ sprints, Lumida Wealth web platform' },
      { value: '100K+ users', label: 'Products served across fintech & retail' },
      { value: 'SEO/AEO', label: 'Metadata, schema, sitemaps, llms.txt' },
    ],
    capabilities: [
      'Next.js App Router: Server Components, Server Actions, streaming, caching',
      'React SaaS dashboards: complex state (Zustand/React Query), data-heavy tables',
      'SEO & AEO: metadata, JSON-LD schema, sitemaps, Core Web Vitals',
      'React-to-Next.js migrations without losing rankings (redirect maps)',
      'TypeScript-first component systems with TailwindCSS',
      'Performance optimization: bundle, images, rendering waterfalls',
      'Vercel deployment, preview environments, edge configuration',
      'Also build with: Storybook component libraries, micro-frontend patterns',
    ],
    caseStudySlugs: ['lumida-wealth', 'saddar', 'borderless-ai'],
    relatedBlogSlugs: ['pre-llm-deterministic-gates-stop-prompt-injection'],
    process: standardProcess,
    faqs: [
      { question: 'Why Next.js instead of plain React for a SaaS?', answer: 'Server rendering gives fast first paint and indexable pages for marketing and docs, while the app itself stays a rich React experience. For most SaaS products that combination wins customers earlier.' },
      { question: 'Can you migrate our React SPA to Next.js?', answer: 'Yes, incrementally: route-by-route migration with a redirect map so existing URLs and rankings are preserved, verified against Search Console data.' },
      { question: 'Do you fix slow Next.js sites?', answer: 'Yes — I audit Core Web Vitals, image sizing, client waterfalls and cache headers, then fix the highest-impact items first with before/after measurement.' },
      { question: 'What does a freelance Next.js engagement look like?', answer: 'Fixed-scope first step (audit, pilot feature or migration slice), weekly demos, code in your repo from day one. Book a 15-min fit call to scope it.' },
    ],
  },
  {
    slug: 'node-backend-development',
    title: 'Node.js & NestJS Backend Development — APIs, PostgreSQL, Scale',
    description:
      'Hire a senior Node.js/NestJS backend engineer: REST APIs, PostgreSQL architecture, auth, queues and 50%-faster API work at Dastgyr (10K+ daily orders). Freelance backend developer and API consultant.',
    tags: ['Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'REST APIs', 'Docker', 'Redis'],
    icon: Server,
    metricDrivenHeader: '50% faster APIs at 10K+ daily orders',
    intro:
      'I design and build Node.js backends that stay boring under load: typed APIs, PostgreSQL schemas that protect invariants, queues for slow work, and observability from day one. At Dastgyr I cut API latency 50% while handling 10K+ daily orders; at Udhaar Book the backend served 100K+ users. Hire me as a freelance NestJS developer, a Node.js API developer, or a PostgreSQL architect for a focused backend engagement.',
    proof: [
      { value: '50% faster APIs', label: 'Dastgyr logistics platform' },
      { value: '10K+ daily orders', label: 'Production throughput handled' },
      { value: '100K+ users', label: 'Udhaar Book backend scale' },
    ],
    capabilities: [
      'NestJS / Express APIs in TypeScript with strict contracts and tests',
      'PostgreSQL architecture: schema design, indexing, Prisma, migrations',
      'Auth & authorization: sessions, JWT, OAuth2, role-based access',
      'Background jobs and queues (also build with Redis/BullMQ)',
      'Payments and webhooks: Stripe integration, idempotency, reconciliation',
      'API performance: query profiling, caching, pagination, rate limits',
      'Docker deployment, CI, health checks and structured logging',
      'Also build with: RabbitMQ/gRPC service boundaries where they earn their keep',
    ],
    caseStudySlugs: ['dastgyr', 'udhaar-book', 'leadiq-ai'],
    relatedBlogSlugs: ['why-ai-must-never-mutate-a-financial-ledger'],
    process: standardProcess,
    faqs: [
      { question: 'NestJS or plain Express?', answer: 'NestJS when the team/product will grow: modules, dependency injection and conventions keep a large codebase navigable. Express/Fastify for small, sharp services. I build both.' },
      { question: 'Can you speed up our slow APIs?', answer: 'Yes. I profile queries and endpoints first, then fix indexing, N+1 patterns, payload size and caching — the same approach behind the 50% latency cut at Dastgyr.' },
      { question: 'Do you design databases or only write APIs?', answer: 'Both. Schema design is where data integrity is won: constraints, transactions and migration safety are part of every backend engagement.' },
      { question: 'How do we start?', answer: 'A fixed-scope backend audit or one vertical slice (one resource end-to-end with tests). Book a 15-min fit call and we agree scope and price up front.' },
    ],
  },
  {
    slug: 'full-stack-saas-mvp-development',
    title: 'Full-Stack SaaS & MVP Development — React, Node, PostgreSQL',
    description:
      'Startup MVP and B2B SaaS development by a senior full-stack TypeScript engineer: Next.js, React Native, Node/NestJS, PostgreSQL, Stripe. From idea to paying users, fixed-scope first step.',
    tags: ['Full-Stack', 'SaaS MVP', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'MERN'],
    icon: Layers,
    metricDrivenHeader: 'Idea to production SaaS, one senior engineer',
    intro:
      'I take SaaS products from idea to production as a single senior full-stack engineer: Next.js frontend, Node/NestJS API, PostgreSQL, auth, Stripe billing and deployment — no handoffs, no agency telephone game. My own product Borderless AI is live in production, and I have shipped inside fintech, retail and logistics teams for 5+ years. If you are a founder who needs a startup MVP developer or a B2B SaaS developer for hire, start with a fixed-scope first slice.',
    proof: [
      { value: 'Live SaaS', label: 'Borderless AI in production' },
      { value: '100K+ users', label: 'Largest product served' },
      { value: '5+ years', label: 'Fintech, retail, logistics, WealthTech' },
    ],
    capabilities: [
      'MVP scoping: smallest sellable slice, fixed price, weekly demos',
      'Multi-tenant SaaS: workspaces, roles, row-level data isolation',
      'Stripe subscriptions, trials, webhooks and billing portals',
      'Admin dashboards, analytics events and audit logs',
      'Web + mobile from shared TypeScript logic (Next.js + React Native)',
      'AI features added safely: guardrails, evals, human approval',
      'Deployment on Vercel/AWS with CI, previews and monitoring',
      'MERN-stack builds and rescues (MongoDB where it fits, PostgreSQL by default)',
    ],
    caseStudySlugs: ['borderless-ai', 'udhaar-book', 'agentic-business-os'],
    relatedBlogSlugs: ['confidence-gated-human-approvals-agentic-saas'],
    process: pilotProcess,
    faqs: [
      { question: 'How fast can an MVP ship?', answer: 'A focused MVP slice typically ships in 2–6 weeks depending on scope. We agree the smallest sellable version first, then iterate with real users instead of building everything up front.' },
      { question: 'What stack do you use for SaaS MVPs?', answer: 'Next.js + TypeScript, Node/NestJS, PostgreSQL with Prisma, Stripe for billing, deployed on Vercel/AWS. Boring, hireable, and fast to iterate — with React Native added when mobile matters.' },
      { question: 'Can you take over an existing SaaS codebase?', answer: 'Yes. I start with a code and architecture audit, fix the riskiest items, then ship features in weekly increments in your repo.' },
      { question: 'How is pricing structured?', answer: 'Fixed-scope first step with a price agreed before work starts. The Safe AI Pilot (7 days, USD 750–1,500) is the usual entry point for AI features; MVP builds are milestone-based.' },
    ],
  },
  {
    slug: 'ai-llm-rag-development',
    title: 'AI / LLM / RAG Development — Safe AI Features for Products',
    description:
      'Freelance AI engineer for LLM integration, RAG with pgvector, OpenAI/Gemini APIs and custom chatbots — with deterministic guardrails, evals and human approval. Safe AI Pilot in 7 days, USD 750–1,500.',
    tags: ['LLM Integration', 'RAG', 'pgvector', 'OpenAI', 'Gemini', 'AI Chatbot', 'Evals', 'Guardrails'],
    icon: Workflow,
    metricDrivenHeader: 'AI suggests, code checks, human approves',
    intro:
      'I add AI features to real products without the hallucination roulette: retrieval over your data (RAG with pgvector), deterministic gates before and after the model, eval suites in CI, and human approval where stakes are high. Borderless AI (live RAG SaaS) and OmniBid (eval-gated claim checking: 96.4% on 28 cases, 80% on a harder 125-case suite) are my public proof. Hire me as a freelance AI engineer, OpenAI API developer, RAG developer or LLM integration consultant — usually starting with the 7-day Safe AI Pilot.',
    proof: [
      { value: 'Live RAG SaaS', label: 'Borderless AI, 14-region checker' },
      { value: '125-case evals', label: 'OmniBid benchmark suite in CI' },
      { value: '7-day pilot', label: 'USD 750–1,500 fixed scope' },
    ],
    capabilities: [
      'RAG pipelines: chunking, embeddings, pgvector search, citations',
      'OpenAI/Gemini integration with structured outputs and tool calling',
      'Deterministic guardrails: pre-LLM gates, schema validation, claim checks',
      'Eval suites and regression benchmarks wired into CI',
      'Custom AI chatbots and support copilots over your documents',
      'Human-in-the-loop review queues with confidence thresholds',
      'Cost/latency engineering: caching, model routing, token budgets',
      'Also build with: LangChain.js, Anthropic/Claude, Pinecone where they fit',
    ],
    caseStudySlugs: ['borderless-ai', 'omnibid', 'devfix'],
    relatedBlogSlugs: ['golden-benchmark-suites-for-production-ai-agents', 'pre-llm-deterministic-gates-stop-prompt-injection'],
    process: pilotProcess,
    faqs: [
      { question: 'How do you stop the AI from hallucinating?', answer: 'Layers: retrieval with citations, deterministic pre/post gates, structured-output validation, eval suites that fail CI on regression, and human approval for high-stakes actions. No single trick — a system.' },
      { question: 'What is the Safe AI Pilot?', answer: 'One AI workflow added to your product in 7 days, fixed scope, USD 750–1,500 depending on scope, with guardrails, evals and human approval built in from day one. Book a 15-min fit call to scope it.' },
      { question: 'Which models and vector stores do you use?', answer: 'OpenAI and Gemini in production today; pgvector on PostgreSQL by default so your data stays in one system. I also build with Anthropic/Claude, LangChain.js and Pinecone when a project calls for them.' },
      { question: 'Can you build a chatbot over our documents?', answer: 'Yes — ingestion, chunking, retrieval with source citations, and a review queue for low-confidence answers, so support teams trust what it says.' },
      { question: 'Do you fine-tune models?', answer: 'Rarely the right first step. Retrieval, prompts, guardrails and evals solve most product problems faster and cheaper; fine-tuning is available as an extended-stack option when data and volume justify it.' },
    ],
  },
  {
    slug: 'ai-automation-agents',
    title: 'AI Automation & Agents — Workflows With Human Approval',
    description:
      'AI automation developer for agentic workflows: document processing, support triage, lead enrichment and internal copilots — deterministic gates, evals and human-in-the-loop approval built in.',
    tags: ['AI Agents', 'Workflow Automation', 'Human-in-the-Loop', 'LLM Workflows', 'MCP', 'Evals'],
    icon: Cpu,
    metricDrivenHeader: 'Agents that ask before they act',
    intro:
      'I build AI automation that operations teams can trust: agents that read, draft and prepare — then stop for human approval before anything irreversible happens. My public work includes DevFix (AI code-fix agent with verification gates) and agentic CRM/banking-statement processing with queues and audit trails. If you need a freelance AI agent developer or workflow automation engineer, we start with one workflow, measured, in a 7-day pilot.',
    proof: [
      { value: 'Eval-gated', label: 'Verification before action (DevFix)' },
      { value: 'Human approval', label: 'Confidence queues, audit trails' },
      { value: '7-day pilot', label: 'One workflow, fixed scope' },
    ],
    capabilities: [
      'Agentic workflows: plan → tool calls → verification → approval',
      'Document processing: extraction, classification, statement parsing',
      'Support/ops triage agents with confidence-based routing',
      'Lead enrichment and CRM automation with audit logs',
      'Queue-backed processing (also build with Redis/BullMQ)',
      'MCP tool integration for internal systems',
      'Eval suites for agent behavior, regression-tested in CI',
      'Also build with: LangGraph-style state machines where complexity earns it',
    ],
    caseStudySlugs: ['devfix', 'agentic-business-os', 'leadiq-ai'],
    relatedBlogSlugs: ['verification-beats-generation-autonomous-code-repair', 'confidence-gated-human-approvals-agentic-saas'],
    process: pilotProcess,
    faqs: [
      { question: 'What kinds of workflows can AI automation handle?', answer: 'Document intake, support triage, data enrichment, report drafting, code repair — anything with a clear input, a checkable output, and a human who can approve exceptions.' },
      { question: 'How do you keep agents from doing damage?', answer: 'Deterministic gates, least-privilege tools, confidence thresholds, human approval for irreversible actions, and full audit logs. The agent proposes; your rules dispose.' },
      { question: 'How long does a first automation take?', answer: 'One workflow in the 7-day Safe AI Pilot (USD 750–1,500 fixed scope), measured against agreed accuracy and time-saved criteria before expanding.' },
      { question: 'Can agents connect to our existing tools?', answer: 'Yes — APIs, webhooks, databases and MCP servers. I integrate with your stack rather than asking you to replace it.' },
    ],
  },
  {
    slug: 'fintech-saas-architecture',
    title: 'Fintech & Multi-Tenant SaaS Architecture — Ledgers, Stripe, Scale',
    description:
      'Fintech app developer and multi-tenant SaaS architect: double-entry ledgers AI must never mutate, Stripe billing, tenant isolation. Udhaar Book 100K+ users, Lumida Wealth 0 rollbacks.',
    tags: ['Fintech', 'Multi-Tenant SaaS', 'Stripe', 'Ledgers', 'PostgreSQL', 'React Native', 'Node.js'],
    icon: Database,
    metricDrivenHeader: 'Money systems with invariants, not vibes',
    intro:
      'I architect fintech and multi-tenant SaaS where correctness is the feature: double-entry ledgers with balance invariants, tenant isolation, idempotent payments and audit trails — with AI kept outside the money path. Proof: Udhaar Book (100K+ users, B2B fintech), Lumida Wealth (US WealthTech, 0 rollbacks across 6+ sprints), Dastgyr (10K+ daily orders, 50% faster APIs). Hire me for fintech app development, multi-tenant architecture, or Stripe integration done properly.',
    proof: [
      { value: '100K+ users', label: 'Udhaar Book B2B fintech' },
      { value: '0 rollbacks', label: 'Lumida Wealth releases' },
      { value: '50% faster APIs', label: 'Dastgyr, 10K+ daily orders' },
    ],
    capabilities: [
      'Double-entry ledger design with pre-commit balance checks',
      'Multi-tenant architecture: isolation, roles, per-tenant limits',
      'Stripe subscriptions, Connect payouts, webhook idempotency',
      'KYC/AML-aware flows and privacy-conscious data handling (GDPR/CCPA-aware)',
      'Reconciliation jobs and financial audit trails',
      'React Native fintech apps with offline-first sync',
      'Deterministic gates so AI never directly mutates money',
      'Load and latency work for transaction-heavy APIs',
    ],
    caseStudySlugs: ['udhaar-book', 'lumida-wealth', 'dastgyr'],
    relatedBlogSlugs: ['why-ai-must-never-mutate-a-financial-ledger'],
    process: standardProcess,
    faqs: [
      { question: 'Can AI be used safely in a fintech product?', answer: 'Yes, outside the ledger: AI reads, explains and drafts; deterministic code validates and posts. My blog post on ledger invariants explains the boundary I implement.' },
      { question: 'How do you handle multi-tenancy?', answer: 'Tenant-scoped data access enforced in code and schema, role-based permissions, per-tenant limits and audit logs — tested with cross-tenant access cases, not assumed.' },
      { question: 'Stripe integration pitfalls you avoid?', answer: 'Non-idempotent webhooks, trusting client-side amounts, missing reconciliation, and trial/dunning edge cases. I build webhook handlers that are safe to replay.' },
      { question: 'Do you work with existing fintech codebases?', answer: 'Yes — audit first (invariants, tenant isolation, payment flows), fix the riskiest gaps, then ship features in weekly increments.' },
    ],
  },
  {
    slug: 'hire-senior-software-engineer',
    title: 'Hire a Senior Software Engineer — Remote, Full-Stack & Mobile',
    description:
      'Hire a remote senior software engineer (5+ years, React/Next.js/React Native/Node, practical AI integration). Previously Lumida Wealth & Udhaar Book; now building through GM Labs, open to senior roles and selective pilots.',
    tags: ['Senior Software Engineer', 'Remote', 'Full-Stack', 'React Native', 'Next.js', 'Node.js', 'AI Integration'],
    icon: Code,
    metricDrivenHeader: 'Senior engineer, founder-led, direct access',
    intro:
      'I am Ghulam Mustafa, a senior full-stack and mobile engineer with 5+ years across US WealthTech (Lumida Wealth), B2B fintech at 100K+ users (Udhaar Book), enterprise retail (Unilever) and logistics (Dastgyr). I now build safe-AI products through GM Labs, my founder-led studio, while exploring my next senior full-time role — and I take selective client pilots. Whether you are hiring a remote senior engineer, a freelance software architect, or a fractional technical lead, you work directly with me.',
    proof: [
      { value: '5+ years', label: 'Production web, mobile & AI' },
      { value: '100K+ users', label: 'Largest product served' },
      { value: '0 rollbacks', label: '6+ sprints at Lumida Wealth' },
    ],
    capabilities: [
      'Senior full-stack: React/Next.js, React Native/Expo, Node/NestJS, PostgreSQL',
      'Practical AI integration: LLM features, RAG, guardrails, evals',
      'Architecture reviews and technical leadership for small teams',
      'Fractional CTO-style guidance: roadmap, hiring bar, build-vs-buy',
      'Codebase rescue: audits, performance, release reliability',
      'Remote collaboration across Asian, European and US-overlap hours',
      'Based in Kuala Lumpur; can work in / relocate to Pakistan',
      'Direct communication — no account managers, no handoffs',
    ],
    caseStudySlugs: ['lumida-wealth', 'udhaar-book', 'borderless-ai'],
    relatedBlogSlugs: ['offline-first-react-native-hermes-100k-users'],
    process: standardProcess,
    faqs: [
      { question: 'Are you available for full-time roles or only freelance?', answer: 'Both paths are open: I am exploring my next senior full-time role while running GM Labs and taking selective pilots. Tell me which door you are knocking on and we will talk specifics.' },
      { question: 'Where are you based and what hours do you overlap?', answer: 'Kuala Lumpur (UTC+8), with strong overlap for Asia-Pacific and European mornings, and US evenings. I can also work in or relocate to Pakistan for the right role.' },
      { question: 'What is your core stack?', answer: 'React, Next.js, TypeScript, React Native/Expo, Node.js/NestJS, PostgreSQL, Firebase, OpenAI/Gemini integration, pgvector, Docker, Prisma and Stripe — production-proven, with a wider extended stack I also build with.' },
      { question: 'How do we start working together?', answer: 'Book a 15-min fit call or email hello@ghulam-mustafa.com. For client work we usually start with a fixed-scope pilot; for roles, I share CV and case studies up front.' },
    ],
  },
]

// Keyword-variant sections generated from the legacy pages that consolidated
// into each hub: exact old titles preserved as anchored H2 headings.
export type VariantSection = { id: string; heading: string; body: string }

const variantBody: Record<string, string> = {
  'react-native-development':
    'This is covered by the React Native practice above: senior, production-proven mobile engineering (100K+ users, offline-first, Hermes performance) with fixed-scope first steps and direct access to me — no agency handoffs.',
  'nextjs-react-development':
    'This is covered by the Next.js & React practice above: App Router architecture, SEO/AEO-ready rendering, TypeScript component systems and measured performance work on production SaaS frontends.',
  'node-backend-development':
    'This is covered by the Node.js backend practice above: typed APIs, PostgreSQL architecture, auth, queues and latency work proven at 10K+ daily orders and 100K+ users.',
  'full-stack-saas-mvp-development':
    'This is covered by the full-stack SaaS practice above: one senior engineer across frontend, API, database, billing and deployment, starting with the smallest sellable slice at a fixed price.',
  'ai-llm-rag-development':
    'This is covered by the safe-AI practice above: RAG with citations, deterministic guardrails, eval suites in CI and human approval — usually starting with the 7-day Safe AI Pilot (USD 750–1,500).',
  'ai-automation-agents':
    'This is covered by the AI automation practice above: agents that prepare and propose, deterministic gates that check, and humans who approve — measured on one workflow first.',
  'fintech-saas-architecture':
    'This is covered by the fintech architecture practice above: ledger invariants, tenant isolation, idempotent Stripe flows and audit trails, proven at 100K+ users with 0-rollback releases.',
  'hire-senior-software-engineer':
    'This is covered by the senior-engineer profile above: 5+ years across WealthTech, fintech, retail and logistics, direct communication, and a fixed-scope first step so fit is proven before commitment.',
}

export function variantSectionsFor(hubSlug: string): VariantSection[] {
  return legacyServiceRedirects
    .filter((s) => s.hub === hubSlug)
    .map((s) => ({
      id: s.slug,
      heading: s.title,
      body: variantBody[hubSlug] ?? '',
    }))
}

// Back-compat export name used by llms routes: now the 8 hubs.
export const seoServices: Service[] = serviceHubs
