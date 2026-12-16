export interface AgencyService {
  id: string
  title: string
  eyebrow: string
  description: string
  deliverables: string[]
  technologies: string[]
}

export interface AgencyCaseStudy {
  id: string
  title: string
  client: string
  category: string
  metric: string
  context: string
  outcome: string
  technologies: string[]
}

export interface EngagementModel {
  title: string
  badge: string
  duration: string
  description: string
  idealFor: string
  features: string[]
}

export const agencyBrand = {
  name: 'GM Labs',
  legalName: 'GM Labs',
  founder: 'Ghulam Mustafa',
  founderTitle: 'Founder & Lead Engineer',
  email: 'hello@ghulam-mustafa.com',
  whatsappMY: '+60 14-813 0908',
  whatsappPK: '+92 308-701 5957',
  hubs: 'Karachi, Pakistan & Kuala Lumpur, Malaysia (Remote-First Digital Practice)',
  tagline: 'Engineering High-Performance Software & Autonomous AI Systems',
  subheadline:
    'Built for startups and growth-stage teams: production web platforms, mission-critical mobile apps, and deterministic AI systems.',
}

export const agencyStats = [
  { value: '100K+', label: 'Active Users on Deployed Platforms' },
  { value: '50%', label: 'API Latency Reduction on Core Services' },
  { value: '99.9%', label: 'Uptime Observed on Unilever Roll' },
  { value: '0', label: 'Rollbacks Across 6+ Consecutive Sprints' },
]

export const agencyServices: AgencyService[] = [
  {
    id: 'agentic-ai',
    eyebrow: 'Autonomous AI',
    title: 'Autonomous AI & Agentic Systems',
    description:
      'We build closed-loop, deterministic agentic workflows that execute real tools, verify their own outputs, and block hallucinations with deterministic gates and claim verification.',
    deliverables: [
      'Agent workflows with MCP and LangGraph-style orchestration, deterministic gates first',
      'Deterministic pre-LLM security gates & prompt-injection defense',
      'Production RAG pipelines with pgvector & semantic retrieval',
      'Real-time streaming UI with sub-second latency feedback',
    ],
    technologies: ['OpenAI', 'Gemini', 'pgvector', 'Next.js', 'MCP', 'LangGraph', 'Claude'],
  },
  {
    id: 'mobile-engineering',
    eyebrow: 'Mobile Platforms',
    title: 'High-Scale Mobile Engineering',
    description:
      'Cross-platform iOS and Android applications engineered in React Native for offline-first reliability, instant startup, and high daily transaction volume.',
    deliverables: [
      'Offline-first synchronization with WatermelonDB & Firebase',
      'Hermes engine tuning, bundle splitting, and memory optimization',
      'Native-module integration for iOS (Swift) & Android (Kotlin) when React Native needs platform APIs',
      'Automated App Store & Google Play CI/CD deployment pipelines',
    ],
    technologies: ['React Native', 'Expo', 'WatermelonDB', 'Firebase', 'Hermes', 'Fastlane'],
  },
  {
    id: 'cloud-saas',
    eyebrow: 'Full-Stack SaaS',
    title: 'Enterprise Web & Distributed Cloud Systems',
    description:
      'Modern web applications and resilient backend microservices built to scale horizontally without unexpected infrastructure cost inflation.',
    deliverables: [
      'High-performance Next.js full-stack architectures & Server Components',
      'Node.js & NestJS distributed REST and GraphQL microservices',
      'Advanced PostgreSQL schema design, indexing, and connection pooling',
      'Multi-tenant OAuth2/SSO authentication & Stripe billing engines',
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'NestJS', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    id: 'audits-optimization',
    eyebrow: 'Advisory & Tuning',
    title: 'Architecture & Performance Audits',
    description:
      'Specialized engineering engagements to unblock stalled development, eliminate production bottlenecks, and establish zero-rollback release cadences.',
    deliverables: [
      'Comprehensive codebase & architectural security review',
      'Frontend & backend latency profiling and observability with Flipper, Sentry, Crashlytics and Datadog-compatible monitoring',
      'Database query optimization and index restructuring',
      'CI/CD workflow automation and automated QA testing suites',
    ],
    technologies: ['Sentry', 'Crashlytics', 'Jest', 'Cypress', 'PostgreSQL', 'Docker'],
  },
]

export const agencyCaseStudies: AgencyCaseStudy[] = [
  {
    id: 'us-wealthtech-platform',
    title: 'AI-Powered Wealth Management Platform',
    client: 'US WealthTech Platform · Led by Founder',
    category: 'Fintech · AI Intelligence · Mobile & Web',
    metric: 'Zero Rollbacks · 6+ Sprints',
    context:
      'High-net-worth investors required ultra-reliable portfolio visibility, real-time sync, and rapid AI-assisted market analysis.',
    outcome:
      'Delivered OAuth2-authenticated cross-platform apps with OpenAI-powered investment insights, achieving zero rollbacks across 6+ consecutive monthly releases.',
    technologies: ['React Native', 'Node.js', 'OpenAI API', 'PostgreSQL', 'OAuth2'],
  },
  {
    id: 'smb-fintech-ledger',
    title: 'High-Concurrency Digital Ledger Engine',
    client: 'SMB Fintech Platform · 100K+ Active Users',
    category: 'SMB Fintech · Offline-First · High Volume',
    metric: '100K+ Active Users · 40% Faster Startup',
    context:
      'A rapidly growing SMB user base on low-bandwidth networks suffered from slow startup times and dropped transaction sessions.',
    outcome:
      'Re-engineered the data layer with offline-first local database sync and tuned the Hermes JavaScript runtime, reducing session drop-offs by 25%.',
    technologies: ['React Native', 'Firebase', 'Hermes', 'Flipper', 'Node.js'],
  },
  {
    id: 'b2b-supply-chain',
    title: 'B2B Commerce & Order Processing Infrastructure',
    client: 'Regional B2B Supply Chain · 10K+ Daily Orders',
    category: 'Logistics · High-Throughput APIs',
    metric: '50% API Latency Drop · 3× Volume Scaled',
    context:
      'Operational logistics systems needed to process 10,000+ daily orders across retailer, warehouse picker, and fleet driver applications.',
    outcome:
      'Re-architected core Node.js/PostgreSQL microservices and Crashlytics native module handlers, halving API response times with zero extra infrastructure costs.',
    technologies: ['Node.js', 'PostgreSQL', 'React Native', 'Crashlytics', 'AWS'],
  },
  {
    id: 'enterprise-fmcg-retail',
    title: 'Enterprise Distributor Retail Network',
    client: 'Multinational FMCG B2B Network · Nationwide',
    category: 'Enterprise B2B · Nationwide Network',
    metric: '30% Engagement Growth · 99.9% Uptime',
    context:
      'Nationwide distributor ordering operations needed higher user adoption and proactive error monitoring to eliminate distributor downtime.',
    outcome:
      'Executed complete UX onboarding overhauls and integrated Sentry telemetry with structured incident response, driving a 30% engagement lift.',
    technologies: ['React Native', 'Sentry', 'Mobile Performance Tuning'],
  },
]

export const engagementModels: EngagementModel[] = [
  {
    title: 'Safe AI Pilot',
    badge: 'Start Here · Fixed Scope',
    duration: '7 Days · USD 750–1,500',
    description:
      'One AI workflow added to your product in 7 days, fixed scope, USD 750–1,500 depending on scope — with deterministic guardrails, evals and human approval built in from day one.',
    idealFor: 'Founders who want proof before a bigger AI build. Book a 15-min fit call or email hello@ghulam-mustafa.com.',
    features: [
      'One production AI workflow, scoped and agreed before we start',
      'Deterministic guardrails: AI suggests, code checks, a human approves',
      'Eval set so quality is measured, not guessed',
      'Handover notes and a clear next-step roadmap',
      'Fixed price agreed upfront — no open-ended hourly billing',
    ],
  },
  {
    title: 'MVP Acceleration Sprint',
    badge: 'Fast Go-to-Market',
    duration: '4 – 6 Weeks',
    description:
      'Turn your product concept or specification into a production-grade, scalable web or mobile application ready for market validation and investor demos.',
    idealFor: 'Early-stage founders, startup teams launching new initiatives.',
    features: [
      'Full architectural specification & database schema design',
      'Production web (Next.js) or mobile (React Native) build',
      'Authentication, database, and Stripe payment gateway integration',
      'Automated CI/CD deployment with complete source code handover',
      '30-day post-launch bug warranty',
    ],
  },
  {
    title: 'Lead Engineer Retainer',
    badge: 'Continuous Velocity',
    duration: 'Monthly Partnership',
    description:
      'High-impact technical leadership and dedicated hands-on senior engineering to accelerate roadmap delivery, lead AI features, and mentor internal teams.',
    idealFor: 'Growth-stage companies scaling engineering capacity with senior expertise.',
    features: [
      'Dedicated sprint capacity for core feature development',
      'Direct multi-agent AI and autonomous workflow integrations',
      'System design, code reviews, and architectural governance',
      'Continuous performance tuning & zero-rollback release management',
      'Direct asynchronous Slack/WhatsApp and weekly sync cadence',
    ],
  },
  {
    title: 'Architecture & AI Advisory',
    badge: 'Targeted Remediation',
    duration: '2 Weeks Fixed',
    description:
      'A deep-dive technical diagnostic into your application stack to identify latency bottlenecks, evaluate security vulnerabilities, and design an AI adoption roadmap.',
    idealFor: 'Companies preparing for scale, investment due diligence, or AI modernization.',
    features: [
      'Full codebase, API, and database audit report',
      'Performance profiling & bottleneck remediation plan',
      'Actionable AI feasibility & architecture roadmap',
      'Executive technical findings presentation with internal leadership',
    ],
  },
]

export const agencyProcess = [
  {
    step: '01',
    title: 'Fit Call + Fixed Scope',
    description:
      'A 15-min fit call to pick one AI workflow worth shipping. We agree the fixed scope, price (USD 750–1,500) and success criteria before any code is written.',
  },
  {
    step: '02',
    title: 'Build With Guardrails & Evals',
    description:
      '7 days of founder-led building: deterministic guardrails first — AI suggests, code checks, a human approves — with an eval set proving quality before launch.',
  },
  {
    step: '03',
    title: 'Handover + Measure',
    description:
      'Deployed to your infrastructure with documentation and 100% IP transfer. We measure cost, latency and quality against the agreed criteria, then decide the next step together.',
  },
]

export interface AgencyTechItem {
  name: string
  category: string
  highlight?: boolean
}

export const agencyTechStack: AgencyTechItem[] = [
  { name: 'LangGraph', category: 'Extended Stack · Agentic AI' },
  { name: 'Model Context Protocol (MCP)', category: 'Extended Stack · Agentic AI' },
  { name: 'React Native', category: 'Mobile', highlight: true },
  { name: 'Next.js 15', category: 'Full-Stack', highlight: true },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Python & FastAPI', category: 'Extended Stack · AI & Backend' },
  { name: 'PostgreSQL & pgvector', category: 'Database', highlight: true },
  { name: 'Supabase', category: 'Backend' },
  { name: 'Docker, CI/CD & Kubernetes-Ready Deployment', category: 'Extended Stack · DevOps' },
  { name: 'AWS & Cloudflare', category: 'Cloud Infra' },
  { name: 'Redis / BullMQ', category: 'Extended Stack · Caching & Queues' },
  { name: 'Stripe API', category: 'Payments' },
]

export interface AgencyAccelerator {
  id: string
  eyebrow: string
  title: string
  proofMetric: string
  description: string
  capabilities: string[]
  referenceUrl: string
}

export const agencyAccelerators: AgencyAccelerator[] = [
  {
    id: 'deterministic-ledger-os',
    eyebrow: 'FINTECH AI ACCELERATOR',
    title: 'Deterministic Ledger & Exception Guardrails',
    proofMetric: 'Debits == Credits · <95% Human Gate',
    description:
      'Pre-built financial AI architecture where LLMs extract statements and propose matches while strict deterministic code enforces double-entry accounting invariants and multi-tenant isolation.',
    capabilities: [
      'Automated sub-95% confidence review queues & 1-click approvals',
      'Immutable audit logs & strict tenant data boundaries',
      'Zero silent balance mutations by probabilistic models',
    ],
    referenceUrl: 'https://ghulam-mustafa.com/projects/agentic-business-os',
  },
  {
    id: 'sandboxed-verification-gates',
    eyebrow: 'AGENTIC RELIABILITY LAB',
    title: 'Sandboxed Verification & Anti-Hallucination Loops',
    proofMetric: '96.4% on 28 Cases · 80% on 125-Case Eval · 80% Sandbox Recovery',
    description:
      'Production-hardened agent guardrails featuring pre-LLM scam/injection gates, frozen claim verification, and isolated Docker execution loops that prove fixes before deployment.',
    capabilities: [
      'Deterministic pre-LLM gates blocking prompt injection attacks',
      'Frozen-state claim verifiers blocking unsupported LLM claims',
      'Ephemeral Docker sandboxing & Model Context Protocol (MCP) tools',
    ],
    referenceUrl: 'https://ghulam-mustafa.com/projects/omnibid',
  },
  {
    id: 'multimodal-ops-rag',
    eyebrow: 'ENTERPRISE OPS & RAG',
    title: 'Multimodal Ops & Compliance-Aware RAG (POC)',
    proofMetric: '1,454 Pathways Modeled · Live Checker: 14 Regions · 28/28 Tests',
    description:
      'Reusable blueprint combining pgvector semantic retrieval, deterministic compliance-aware scoring (PDPA, MAS TRM, BNM RMIT), and multimodal Vision pipelines for rapid enterprise rollouts.',
    capabilities: [
      'Neon pgvector hybrid RAG anchored in official policy documents',
      'Multimodal vision triage with Haversine spatial deduplication',
      'Live corporate registry lookups & human-governed RACI exports',
    ],
    referenceUrl: 'https://ghulam-mustafa.com/projects/asean-poc-architect',
  },
]

export interface AgencyFAQ {
  question: string
  answer: string
  category: 'Services' | 'Delivery & Process' | 'Legal & IP' | 'AI & Security'
}

export const agencyFaqs: AgencyFAQ[] = [
  {
    category: 'Services',
    question: 'What engineering services does GM Labs specialize in?',
    answer:
      'GM Labs specializes in 4 core practice areas: (1) Deterministic AI & agentic systems with guardrails, evals and human approval (extended stack includes LangGraph and MCP), (2) Cross-platform mobile engineering with React Native and Expo, (3) Full-Stack SaaS platforms with Next.js 15, Node.js/NestJS and PostgreSQL (Python/FastAPI available in the extended stack), and (4) Technical architecture and latency optimization audits.',
  },
  {
    category: 'Delivery & Process',
    question: 'How is GM Labs different from traditional dev agencies or outsource shops?',
    answer:
      'GM Labs is founder-led. You work directly with Ghulam Mustafa, who personally architects, reviews, and implements your core systems; specialist help is brought in only when scope needs it, with your approval. You never get passed to junior developers or non-technical account managers.',
  },
  {
    category: 'Legal & IP',
    question: 'Who owns the intellectual property (IP) and source code?',
    answer:
      'You own 100% of the code, architecture documents, and digital assets. Upon milestone invoice clearance, all custom source code created for your project transfers exclusively to your business. We retain no proprietary licensing hold or vendor lock-in.',
  },
  {
    category: 'Legal & IP',
    question: 'Do you sign bilateral Non-Disclosure Agreements (NDAs)?',
    answer:
      'Yes, absolutely. We routinely sign bilateral NDAs before receiving access to private repositories, architecture schematics, or sensitive product specifications.',
  },
  {
    category: 'AI & Security',
    question: 'How does GM Labs ensure client code and data are not used for public AI training?',
    answer:
      'Your code and data are never used to train public models. Zero-retention API options and private deployment are available where required, and we agree the data-handling setup with you before work starts.',
  },
  {
    category: 'Delivery & Process',
    question: 'How quickly can GM Labs initiate a new sprint or project?',
    answer:
      'Most engagements can kick off within 48 to 72 hours following the initial technical discovery session and SOW sign-off.',
  },
  {
    category: 'Services',
    question: 'What engagement models and pricing structures do you offer?',
    answer:
      'Start with the Safe AI Pilot: 7 days, fixed scope, USD 750–1,500 depending on scope — one AI workflow added to your product with deterministic guardrails, evals and human approval. Book a 15-min fit call or email hello@ghulam-mustafa.com. Beyond the pilot we offer: (1) Fixed-Scope Sprints with milestone-based billing for defined MVPs or feature modules, (2) Dedicated Monthly Retainers for continuous senior engineering capacity, and (3) 2-Week Architecture & AI Audits for targeted bottleneck remediation.',
  },
  {
    category: 'Delivery & Process',
    question: 'What timezones and working hours does GM Labs support?',
    answer:
      'We offer flexible overlap across North American (US Eastern/Pacific), European (GMT/CET), and Asia-Pacific working hours. We provide synchronous standups when needed and continuous asynchronous updates via Slack, Loom, and GitHub.',
  },
  {
    category: 'Legal & IP',
    question: 'What is included in the 30-day post-launch warranty?',
    answer:
      'Every fixed-scope deliverable includes a complimentary 30-day warranty starting on production handover. Any reproducible bug or deviation from the agreed Statement of Work is remediated at zero additional charge.',
  },
  {
    category: 'Services',
    question: 'Can GM Labs help audit and optimize an existing slow or legacy application?',
    answer:
      'Yes. We specialize in deep-dive performance profiling, database index optimization, and API restructuring. Across past enterprise fintech and B2B commerce systems led by our founder, we have reduced API latency by up to 50% and slashed mobile startup times by 40%.',
  },
  {
    category: 'Delivery & Process',
    question: 'How do we get started with GM Labs?',
    answer:
      'Reach out directly via our intake section, email hello@ghulam-mustafa.com, or contact us on WhatsApp. We schedule a 30-minute discovery session and provide a concrete technical roadmap and milestone proposal within 48 hours.',
  },
]

