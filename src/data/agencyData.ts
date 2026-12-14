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
  founderTitle: 'Founder & Senior Full-Stack, Mobile and AI Engineer',
  email: 'hello@ghulam-mustafa.com',
  whatsappMY: '+60 14-813 0908',
  whatsappPK: '+92 308-701 5957',
  hubs: 'Karachi, Pakistan & Kuala Lumpur, Malaysia · Remote',
  tagline: 'Full-Stack, Mobile & Generative AI Development',
  subheadline:
    'I’m Ghulam Mustafa, the engineer behind GM Labs. I build SaaS products and mobile apps for founders and product teams. I also integrate LLMs, build document search with RAG and connect AI agents to tools through MCP.',
}

export const agencyStats = [
  { value: '100K+', label: 'Active users on the ledger app' },
  { value: '50%', label: 'Lower API latency on the B2B marketplace' },
  { value: '40%', label: 'Faster startup on the ledger app' },
  { value: '0', label: 'Rollbacks over 6+ wealth platform sprints' },
]

export const agencyServices: AgencyService[] = [
  {
    id: 'agentic-ai',
    eyebrow: 'AI engineering',
    title: 'Generative AI & LLM integration',
    description:
      'I build assistants that search your documents, extract information and call your APIs. We test the model on examples from your workflow and decide which actions need human approval.',
    deliverables: [
      'AI agents connected to tools through LangGraph and MCP',
      'Input checks for suspicious instructions before model calls',
      'Document search and retrieval (RAG) with pgvector',
      'Streaming replies so users can read as the answer arrives',
    ],
    technologies: ['LangGraph', 'MCP', 'OpenAI', 'Gemini', 'Claude', 'pgvector', 'Next.js'],
  },
  {
    id: 'mobile-engineering',
    eyebrow: 'iOS & Android',
    title: 'React Native development',
    description:
      'I build mobile apps for iOS and Android. For teams with an existing app, I can trace slow starts, investigate crashes and improve how data syncs on unreliable connections.',
    deliverables: [
      'Offline-first synchronization with WatermelonDB & Firebase',
      'Hermes engine tuning, bundle splitting, and memory optimization',
      'Custom native bridge modules for iOS (Swift) & Android (Kotlin)',
      'Automated App Store & Google Play CI/CD deployment pipelines',
    ],
    technologies: ['React Native', 'Expo', 'WatermelonDB', 'Firebase', 'Hermes', 'Fastlane'],
  },
  {
    id: 'cloud-saas',
    eyebrow: 'Full-Stack SaaS',
    title: 'Web apps, APIs & cloud services',
    description:
      'I build SaaS products with Next.js, Node.js and PostgreSQL. That includes the screens customers use, the APIs behind them and the tools your team needs to manage accounts.',
    deliverables: [
      'Next.js dashboards and React Server Components',
      'Node.js & NestJS distributed REST and GraphQL microservices',
      'Advanced PostgreSQL schema design, indexing, and connection pooling',
      'Multi-tenant OAuth2/SSO authentication & Stripe billing engines',
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'NestJS', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    id: 'audits-optimization',
    eyebrow: 'Performance',
    title: 'Architecture & performance reviews',
    description:
      'If a screen loads slowly, I trace the request from the app to the database. You get a list of fixes in priority order and a way to measure the difference.',
    deliverables: [
      'Comprehensive codebase & architectural security review',
      'Frontend & backend latency profiling with Flipper, Sentry & Datadog',
      'Database query optimization and index restructuring',
      'CI/CD workflow automation and automated QA testing suites',
    ],
    technologies: ['Sentry', 'Crashlytics', 'Jest', 'Cypress', 'PostgreSQL', 'Docker'],
  },
]

export const agencyCaseStudies: AgencyCaseStudy[] = [
  {
    id: 'us-wealthtech-platform',
    title: 'Portfolio tracking for investors',
    client: 'US wealth management platform · Senior Software Engineer',
    category: 'Fintech · Web & mobile',
    metric: 'No rollbacks over 6+ sprints',
    context:
      'Investors needed to see recent portfolio changes whether they signed in on a phone or a computer.',
    outcome:
      'I built portfolio tracking, real-time sync and OAuth2 sign-in across web, iOS and Android. I also used the OpenAI API to add investment insights. The team released updates monthly.',
    technologies: ['React Native', 'Node.js', 'OpenAI API', 'PostgreSQL', 'OAuth2'],
  },
  {
    id: 'smb-fintech-ledger',
    title: 'A digital ledger for small businesses',
    client: 'Mobile payments · Software Engineer',
    category: 'Fintech · Offline access',
    metric: '100K+ Active Users · 40% Faster Startup',
    context:
      'Shopkeepers on slow connections had to wait for the app to open before they could record a sale or check a balance.',
    outcome:
      'I worked on ledger, credit and payment flows, profiled startup with Flipper and tuned Hermes. I also helped the team move ledger data to WatermelonDB for offline access. Session drop-off fell by 25%.',
    technologies: ['React Native', 'Firebase', 'Hermes', 'Flipper', 'Node.js'],
  },
  {
    id: 'b2b-supply-chain',
    title: 'Order picking for a B2B marketplace',
    client: 'Retail logistics · Contract Full-Stack Engineer',
    category: 'Commerce · 10K+ orders a day',
    metric: '50% lower API latency · 3× traffic',
    context:
      'An order passes from a retailer to warehouse staff and then to a driver. Slow API calls and mobile crashes interrupted that work.',
    outcome:
      'I built the warehouse picker app, contributed to the retailer and driver apps and traced crashes with Crashlytics. I worked with the backend team to reduce response times in Node.js and PostgreSQL.',
    technologies: ['Node.js', 'PostgreSQL', 'React Native', 'Crashlytics', 'AWS'],
  },
  {
    id: 'enterprise-fmcg-retail',
    title: 'Mobile ordering for distributors',
    client: 'Retail network in Pakistan · Contract Mobile Developer',
    category: 'Retail · React Native',
    metric: '30% increase in engagement',
    context:
      'Distributors needed to get through onboarding and start placing orders. The team also needed to know when the app failed in the field.',
    outcome:
      'I revised onboarding and added Sentry monitoring and error boundaries. That gave the team reports to investigate when a distributor ran into a problem.',
    technologies: ['React Native', 'Sentry', 'Mobile Performance Tuning'],
  },
]

export const engagementModels: EngagementModel[] = [
  {
    title: 'MVP development',
    badge: 'Fixed scope',
    duration: '4 – 6 Weeks',
    description:
      'We choose the first workflow your customers need, agree on milestones and build a web or mobile version you can put in front of them. Timing depends on scope.',
    idealFor: 'Founders testing a product idea with early customers.',
    features: [
      'Full architectural specification & database schema design',
      'Production web (Next.js) or mobile (React Native) build',
      'Authentication, database, and Stripe payment gateway integration',
      'Automated CI/CD deployment with complete source code handover',
      '30-day post-launch bug warranty',
    ],
  },
  {
    title: 'Ongoing engineering support',
    badge: 'Monthly retainer',
    duration: 'Monthly Partnership',
    description:
      'I work alongside your developers on new features, review changes and help resolve performance issues. We agree on priorities and available hours each month.',
    idealFor: 'Teams that need a senior engineer for ongoing work.',
    features: [
      'Reserved development time for agreed features',
      'LLM integrations and AI agents for existing workflows',
      'System design, code reviews and mentoring',
      'Performance monitoring and release planning',
      'Slack or WhatsApp updates and a weekly call',
    ],
  },
  {
    title: 'Architecture & AI consulting',
    badge: 'Technical review',
    duration: '2 Weeks Fixed',
    description:
      'I review your code, API performance and data flows. You get a written assessment of the main risks, recommended fixes and where AI could help.',
    idealFor: 'Teams planning a migration, reviewing a slow app or evaluating an AI feature.',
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
    title: 'Agree on the scope',
    description:
      'We walk through the product, who uses it and what is getting in their way. I outline the work, milestones and estimated timeline.',
  },
  {
    step: '02',
    title: 'Build and test',
    description:
      'I work in two-week cycles and share a staging link so you can try each change. We review feedback and test the main workflows before release.',
  },
  {
    step: '03',
    title: 'Launch and handover',
    description:
      'I deploy to your cloud account and hand over the code and documentation. Fixed-scope projects include 30 days of bug fixes under the agreed terms.',
  },
]

export interface AgencyTechItem {
  name: string
  category: string
  highlight?: boolean
}

export const agencyTechStack: AgencyTechItem[] = [
  { name: 'OpenAI API', category: 'Generative AI', highlight: true },
  { name: 'RAG', category: 'Generative AI' },
  { name: 'LangGraph', category: 'Agentic AI', highlight: true },
  { name: 'Model Context Protocol (MCP)', category: 'Agentic AI', highlight: true },
  { name: 'React Native', category: 'Mobile', highlight: true },
  { name: 'Next.js 15', category: 'Full-Stack', highlight: true },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Python & FastAPI', category: 'AI & Backend', highlight: true },
  { name: 'PostgreSQL & pgvector', category: 'Database', highlight: true },
  { name: 'Supabase', category: 'Backend' },
  { name: 'Docker & Kubernetes', category: 'DevOps' },
  { name: 'AWS & Cloudflare', category: 'Cloud Infra' },
  { name: 'Redis', category: 'Caching & Queues' },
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
    eyebrow: 'AGENTIC BUSINESS OS',
    title: 'Matching invoices to bank statements',
    proofMetric: 'Review threshold · Below 95% confidence',
    description:
      'The model reads statements and suggests matching invoices. Code checks that debits and credits balance, and a person reviews uncertain matches.',
    capabilities: [
      'Review queue and one-click approval for uncertain matches',
      'Separate customer records and an audit log of changes',
      'Ledger updates must pass accounting checks',
    ],
    referenceUrl: 'https://ghulam-mustafa.com/projects/agentic-business-os',
  },
  {
    id: 'sandboxed-verification-gates',
    eyebrow: 'OMNIBID & DEVFIX',
    title: 'Checking AI proposals and code fixes',
    proofMetric: 'OmniBid · 27/28 decisions correct  ·  DevFix · 8/10 builds fixed',
    description:
      'OmniBid checks proposal claims against a freelancer’s profile. DevFix tries a suggested repair in Docker and runs the build to see whether it worked.',
    capabilities: [
      'Job filters for suspicious requests and missing details',
      'Proposal checks against a saved profile',
      'Temporary Docker environments and MCP tools',
    ],
    referenceUrl: 'https://ghulam-mustafa.com/projects/omnibid',
  },
  {
    id: 'multimodal-ops-rag',
    eyebrow: 'SEARCH & OPERATIONS',
    title: 'Looking up rules and reviewing reports',
    proofMetric: 'Borderless · 1,454 pathways  ·  ASEAN pilot planner · 28 tests passed',
    description:
      'Borderless retrieves visa guidance for follow-up questions. The ASEAN pilot planner checks vendor details against project requirements. TownshipPulse groups nearby reports of the same issue.',
    capabilities: [
      'Policy lookup with Neon and pgvector',
      'Photo review and location matching using Haversine distance',
      'Company registry checks and responsibility charts for review',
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
    question: 'What can I hire GM Labs to build?',
    answer:
      'I build web and mobile apps, backend APIs and generative AI features. That includes connecting LLMs to company documents, building AI agents and reviewing existing systems for performance problems.',
  },
  {
    category: 'Delivery & Process',
    question: 'Who will work on my project?',
    answer:
      'You’ll work directly with me, Ghulam Mustafa. I write code, review technical decisions and discuss progress with you. If a project needs another specialist, we can agree on their role before work begins.',
  },
  {
    category: 'Legal & IP',
    question: 'Who owns the source code?',
    answer:
      'The agreed custom work transfers to you under the payment terms in our agreement. Existing tools and third-party libraries have separate terms. The commercial terms explain what the handover covers.',
  },
  {
    category: 'Legal & IP',
    question: 'Can we sign a mutual NDA?',
    answer:
      'Yes. We can arrange a mutual NDA before you share private repositories, product specifications or internal documents.',
  },
  {
    category: 'AI & Security',
    question: 'How do you handle private data in AI features?',
    answer:
      'Before choosing a model, we review what data the feature needs, which provider would receive it and how it handles training and retention. We can discuss a private deployment if your project requires one.',
  },
  {
    category: 'Delivery & Process',
    question: 'When could you start?',
    answer:
      'I’ll confirm availability after we discuss the work. A start within 48 to 72 hours of signing the scope may be possible, depending on existing commitments.',
  },
  {
    category: 'Services',
    question: 'How do you price projects?',
    answer:
      'For a defined feature or MVP, I quote a fixed scope with milestone payments. For ongoing work, we can agree on a monthly retainer. I also offer a two-week technical review.',
  },
  {
    category: 'Delivery & Process',
    question: 'Can we work across time zones?',
    answer:
      'I’m based in Kuala Lumpur (UTC+8). Tell me your team’s time zone and when you need live meetings. We can agree on overlap and share updates through Slack, Loom or GitHub.',
  },
  {
    category: 'Legal & IP',
    question: 'What does the 30-day warranty cover?',
    answer:
      'For fixed-scope work, I fix reproducible bugs in the agreed deliverables during the warranty period. New features and third-party changes fall outside that scope. See the commercial terms for details.',
  },
  {
    category: 'Services',
    question: 'Can you help with a slow app someone else built?',
    answer:
      'Yes. Show me the screen or request that feels slow. I can profile the app, trace API calls, inspect database queries and recommend which change to test first.',
  },
  {
    category: 'Delivery & Process',
    question: 'What should I send you first?',
    answer:
      'Send a short description of your product, the problem and any deadline by email or WhatsApp. A public link or screenshot helps. We can use a 30-minute call to decide on scope and next steps.',
  },
]

