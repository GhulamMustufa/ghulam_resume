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
  hubs: 'Kuala Lumpur, Malaysia · working remote',
  tagline: 'AI agents, RAG and LLM features — plus React Native and Next.js — that hold up in production',
  subheadline:
    'I build agentic AI workflows, RAG and LLM features, plus mobile apps and web products, for startups and growth-stage teams. You work with me directly.',
}

export const agencyStats = [
  { value: '100K+', label: 'Active users — Udhaar Book' },
  { value: '50%', label: 'Faster APIs — Dastgyr' },
  { value: '99.9%', label: 'Uptime observed — Unilever Roll' },
  { value: '0', label: 'Rollbacks in 6+ sprints — Lumida Wealth' },
]

export const agencyServices: AgencyService[] = [
  {
    id: 'agentic-ai',
    eyebrow: 'AI Engineering',
    title: 'Agentic AI, RAG & LLM Workflows — With Checks',
    description:
      'I add agentic AI workflows to your product — LLM agents and RAG with LangGraph/MCP where they fit, guardrails and evals around them — but the AI never has the final word. Code checks every output, and a human approves anything risky. That is how OmniBid blocks unsupported claims (80% on a 125-case eval, published).',
    deliverables: [
      'Agent workflows with MCP and LangGraph where they fit, code checks first',
      'Checks before the model runs: prompt-injection and scam filters',
      'RAG over your documents with pgvector, answers tied to sources',
      'Streaming UI so users see progress instead of a spinner',
    ],
    technologies: ['OpenAI', 'Gemini', 'pgvector', 'Next.js', 'MCP', 'LangGraph', 'Claude'],
  },
  {
    id: 'mobile-engineering',
    eyebrow: 'Mobile Apps',
    title: 'React Native Apps for iOS & Android',
    description:
      'One React Native codebase for iOS and Android. I have shipped this at 100K+ users (Udhaar Book), including offline sync for users on weak networks.',
    deliverables: [
      'Offline-first sync with WatermelonDB and Firebase',
      'Startup and memory tuning with Hermes — 40% faster startup at Udhaar Book',
      'Native modules in Swift/Kotlin when React Native needs a platform API',
      'App Store and Play Store releases, automated with CI/CD',
    ],
    technologies: ['React Native', 'Expo', 'WatermelonDB', 'Firebase', 'Hermes', 'Fastlane'],
  },
  {
    id: 'cloud-saas',
    eyebrow: 'Web & SaaS',
    title: 'Next.js, Node and PostgreSQL Products',
    description:
      'Web apps and backends that stay boring under load: typed APIs, a database schema that protects your data, and costs you can predict. Dastgyr ran 10K+ orders a day on this kind of setup.',
    deliverables: [
      'Next.js apps with Server Components, fast first paint',
      'Node.js and NestJS APIs, REST or GraphQL',
      'PostgreSQL schema, indexes and pooling — the unglamorous part that decides speed',
      'Auth (OAuth2/SSO), multi-tenancy and Stripe billing',
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'NestJS', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    id: 'audits-optimization',
    eyebrow: 'Audits',
    title: 'Performance & Architecture Audits',
    description:
      'Your app is slow, or releases keep breaking. I profile it, find the real bottleneck, and give you a fix list in priority order — then fix the top items if you want.',
    deliverables: [
      'Codebase and security review, written up plainly',
      'Latency profiling with Flipper, Sentry and Crashlytics (Datadog-compatible monitoring too)',
      'Slow queries and missing indexes, fixed and measured',
      'CI/CD and automated tests so releases stop being scary',
    ],
    technologies: ['Sentry', 'Crashlytics', 'Jest', 'Cypress', 'PostgreSQL', 'Docker'],
  },
]

export const agencyCaseStudies: AgencyCaseStudy[] = [
  {
    id: 'us-wealthtech-platform',
    title: 'Lumida Wealth — investor app',
    client: 'Lumida Wealth · Aug 2025 – Jun 2026',
    category: 'Fintech · AI features · Mobile & Web',
    metric: 'Zero Rollbacks · 6+ Sprints',
    context:
      'Investors needed portfolio numbers they could trust, synced in real time, with AI insights on top.',
    outcome:
      'I shipped OAuth2-secured apps with OpenAI-powered insights across iOS, Android and web. Zero rollbacks in 6+ monthly releases while I was there.',
    technologies: ['React Native', 'Node.js', 'OpenAI API', 'PostgreSQL', 'OAuth2'],
  },
  {
    id: 'smb-fintech-ledger',
    title: 'Udhaar Book — ledger app for small businesses',
    client: 'Udhaar Book · 100K+ active users',
    category: 'Fintech · Offline-first · Mobile',
    metric: '100K+ Active Users · 40% Faster Startup',
    context:
      'Small-business users on weak networks were waiting on slow startups and losing sessions mid-transaction.',
    outcome:
      'I rebuilt the data layer for offline-first sync and tuned Hermes. Startup got 40% faster and session drop-offs fell 25%.',
    technologies: ['React Native', 'Firebase', 'Hermes', 'Flipper', 'Node.js'],
  },
  {
    id: 'b2b-supply-chain',
    title: 'Dastgyr — retailer, picker and driver apps',
    client: 'Dastgyr · 10K+ orders a day',
    category: 'Logistics · APIs · Mobile',
    metric: '50% API Latency Drop · 3× Volume Scaled',
    context:
      'Three apps — retailer, warehouse picker, driver — had to keep up with 10,000+ orders a day.',
    outcome:
      'I built the picker app from scratch and helped cut API response times in half on Node.js/PostgreSQL. Same infrastructure, 3x the volume.',
    technologies: ['Node.js', 'PostgreSQL', 'React Native', 'Crashlytics', 'AWS'],
  },
  {
    id: 'enterprise-fmcg-retail',
    title: "Unilever Roll — distributor ordering app",
    client: 'Unilever Pakistan · nationwide',
    category: 'Retail · B2B ordering · Mobile',
    metric: '30% Engagement Growth · 99.9% Uptime',
    context:
      'Distributors across Pakistan order through this app. Adoption was flat and errors were found by users, not by us.',
    outcome:
      'I reworked onboarding and added Sentry monitoring with a proper incident routine. Engagement rose 30%, uptime held at 99.9%.',
    technologies: ['React Native', 'Sentry', 'Mobile Performance Tuning'],
  },
]

export const engagementModels: EngagementModel[] = [
  {
    title: 'Safe AI Pilot',
    badge: 'Start Here · Fixed Scope',
    duration: '7 Days · USD 750–1,500',
    description:
      'One AI workflow in your product in 7 days. Fixed scope, USD 750–1,500 depending on scope. Code checks, an eval set and human approval are part of it from day one, not extras.',
    idealFor: 'Founders who want proof before a bigger AI build. Book a 15-min fit call or email hello@ghulam-mustafa.com.',
    features: [
      'One production AI workflow, scoped and agreed before I start',
      'AI suggests, code checks, a human approves',
      'Eval set so quality is measured, not guessed',
      'Handover notes and a clear next-step roadmap',
      'Fixed price agreed upfront — no open-ended hourly billing',
    ],
  },
  {
    title: 'MVP Build',
    badge: '4–6 weeks, fixed scope',
    duration: '4 – 6 Weeks',
    description:
      'You have an idea or a spec. I build the smallest real version — web or mobile — that users can actually try and pay for.',
    idealFor: 'Founders who need a real product in front of users, not another deck.',
    features: [
      'Scope and database schema agreed up front, in writing',
      'Web (Next.js) or mobile (React Native) build, in your repo from day one',
      'Auth, database and Stripe payments included',
      'CI/CD deployment and full source-code handover',
      '30-day post-launch bug warranty',
    ],
  },
  {
    title: 'Lead Engineer Retainer',
    badge: 'Monthly',
    duration: 'Monthly, part-time',
    description:
      'I join your team part-time: ship features, review code, own the AI parts. Direct Slack/WhatsApp access to me, weekly demo, no account managers.',
    idealFor: 'Teams that need a senior engineer now, without a 3-month hiring process.',
    features: [
      'Hands-on feature work every week, not just advice',
      'AI features and agent workflows, built and checked',
      'System design and code reviews',
      'Performance fixes and calmer releases',
      'Async updates on Slack/WhatsApp, one weekly sync',
    ],
  },
  {
    title: 'Architecture & AI Advisory',
    badge: 'Fixed price, written report',
    duration: '2 Weeks Fixed',
    description:
      'Two weeks inside your codebase: where it is slow, where it is risky, and where AI would actually help. You get a written report and a fix list in priority order.',
    idealFor: 'Founders before a fundraise, a scale-up, or an AI build they are unsure about.',
    features: [
      'Codebase, API and database audit, in plain language',
      'Performance profile with the top bottlenecks named',
      'Honest AI plan: what to build, what to skip',
      'Findings call with you and your team',
    ],
  },
]

export const agencyProcess = [
  {
    step: '01',
    title: 'Fit Call + Fixed Scope',
    description:
      'A 15-min fit call to pick one AI workflow worth shipping. Scope, price (USD 750–1,500) and success criteria are agreed before I write any code.',
  },
  {
    step: '02',
    title: 'Build, With Checks & Evals',
    description:
      '7 days of building, by me: code checks first, then the model, with an eval set proving quality before launch.',
  },
  {
    step: '03',
    title: 'Handover + Measure',
    description:
      'Deployed on your infrastructure, documented, 100% of the IP yours. We check cost, latency and quality against what we agreed, then decide the next step.',
  },
]

export interface AgencyTechItem {
  name: string
  category: string
  highlight?: boolean
}

export const agencyTechStack: AgencyTechItem[] = [
  { name: 'LangGraph', category: 'Also build with · AI agents' },
  { name: 'Model Context Protocol (MCP)', category: 'Also build with · AI agents' },
  { name: 'React Native', category: 'Mobile', highlight: true },
  { name: 'Next.js 15', category: 'Full-Stack', highlight: true },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Python & FastAPI', category: 'Also build with · AI & backend' },
  { name: 'PostgreSQL & pgvector', category: 'Database', highlight: true },
  { name: 'Supabase', category: 'Backend' },
  { name: 'Docker, CI/CD & Kubernetes-Ready Deployment', category: 'Also build with · DevOps' },
  { name: 'AWS & Cloudflare', category: 'Cloud Infra' },
  { name: 'Redis / BullMQ', category: 'Also build with · Queues' },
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
    eyebrow: 'FINTECH, FROM MY OWN BUILD',
    title: 'AI That Never Touches the Ledger',
    proofMetric: 'Debits == Credits · <95% Human Gate',
    description:
      'From my agentic CRM build: the model reads bank statements and proposes matches, plain code enforces debits == credits, and anything under 95% confidence waits for a human. The AI never writes a balance.',
    capabilities: [
      'Under-95% confidence items go to a review queue, one click to approve',
      'Audit log for every entry, tenants kept separate',
      'No silent balance changes by a model, ever',
    ],
    referenceUrl: 'https://ghulam-mustafa.com/projects/agentic-business-os',
  },
  {
    id: 'sandboxed-verification-gates',
    eyebrow: 'FROM OMNIBID + DEVFIX',
    title: 'Checking AI Output Before It Ships',
    proofMetric: '96.4% on 28 Cases · 80% on 125-Case Eval · 80% Sandbox Recovery',
    description:
      'Patterns from OmniBid and DevFix: filter scams and injections before the model runs, check every claim against source data, and run code fixes in a Docker sandbox until the build passes.',
    capabilities: [
      'Scam and prompt-injection filters that run before the model',
      'Claim checks against a frozen copy of the real data',
      'Docker sandboxing and MCP tools for agent work',
    ],
    referenceUrl: 'https://ghulam-mustafa.com/projects/omnibid',
  },
  {
    id: 'multimodal-ops-rag',
    eyebrow: 'FROM BORDERLESS AI (LIVE)',
    title: 'RAG Over Official Documents',
    proofMetric: '1,454 Pathways Modeled · Live Checker: 16 Countries · 28/28 Tests',
    description:
      'Borderless AI is live: pgvector search over official government documents, points calculated by plain rules in code, and answers that cite their source. The same shape works for policy, support and compliance docs.',
    capabilities: [
      'pgvector retrieval anchored in official documents',
      'Vision triage where photos are part of the workflow',
      'Exports a human reviews before anything is sent',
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
    question: 'What do you actually build?',
    answer:
      'Four things, mostly: (1) AI features and agent workflows with code checks, evals and human approval (LangGraph and MCP are in my also-build-with stack), (2) React Native apps with Expo, (3) Next.js/Node/PostgreSQL SaaS products (Python/FastAPI also available), and (4) performance and architecture audits when something is slow or stuck.',
  },
  {
    category: 'Delivery & Process',
    question: 'How is this different from hiring an agency?',
    answer:
      'GM Labs is me. You talk to the person writing the code — I design it, build it and review it. If a project needs a specialist, I bring one in only with your approval. No account managers, no juniors learning on your budget.',
  },
  {
    category: 'Legal & IP',
    question: 'Who owns the intellectual property (IP) and source code?',
    answer:
      'You do — 100%. When a milestone is paid, the code and docs are yours. I keep no licence hold and no lock-in tricks.',
  },
  {
    category: 'Legal & IP',
    question: 'Do you sign bilateral Non-Disclosure Agreements (NDAs)?',
    answer:
      'Yes. I sign NDAs before I see your repo or specs — send yours, or I can send a standard one.',
  },
  {
    category: 'AI & Security',
    question: 'Will my code or data train a public AI model?',
    answer:
      'No. Your code and data are never used to train public models. Where you need it, I use zero-retention API options or private deployment, and we agree the setup before work starts.',
  },
  {
    category: 'Delivery & Process',
    question: 'How soon can you start?',
    answer:
      'Usually within a few days of the fit call and agreed scope. If I cannot start that fast, I will tell you on the call, not after you pay.',
  },
  {
    category: 'Services',
    question: 'What engagement models and pricing structures do you offer?',
    answer:
      'Start with the Safe AI Pilot: 7 days, fixed scope, USD 750–1,500 depending on scope — one AI workflow in your product, with checks, evals and human approval. Book a 15-min fit call or email hello@ghulam-mustafa.com. After that: fixed-scope MVP builds, a monthly retainer, or a 2-week audit.',
  },
  {
    category: 'Delivery & Process',
    question: 'What hours do you overlap?',
    answer:
      'I am in Kuala Lumpur (UTC+8). That overlaps well with Asia-Pacific and European mornings, and US evenings. Most updates are async — Slack, Loom, GitHub — with live calls when they help.',
  },
  {
    category: 'Legal & IP',
    question: 'What is included in the 30-day post-launch warranty?',
    answer:
      'Fixed-scope work includes 30 days of bug fixes after handover. If it is a real bug against what we agreed, I fix it free.',
  },
  {
    category: 'Services',
    question: 'Can you fix our slow existing app?',
    answer:
      'Yes — it is a common first job. I profile first, then fix indexes, queries and rendering in that order. Past results: APIs 50% faster at Dastgyr, app startup 40% faster at Udhaar Book.',
  },
  {
    category: 'Delivery & Process',
    question: 'How do we start?',
    answer:
      'Email hello@ghulam-mustafa.com, message me on WhatsApp, or book the 15-min fit call. You get a concrete scope and price within 48 hours of that call — or an honest no if it is not a fit.',
  },
]

