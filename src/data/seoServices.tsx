import { Smartphone, Globe, Code, Server, Sparkles, Cloud, Database, Monitor, Layers, Cpu } from 'lucide-react'
import { Service } from '@/types/portfolio'

export const seoServices: Service[] = [
  // --- MOBILE & REACT NATIVE ---
  {
    slug: 'freelance-react-native-developer',
    title: 'Freelance React Native Developer',
    description: 'I build React Native apps, connect them to your existing APIs and prepare releases for both app stores.',
    tags: ['React Native', 'Freelance', 'iOS', 'Android', 'Mobile App Development'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'One codebase for iOS and Android',
    capabilities: ['Cross-Platform Development', 'Custom UI/UX', 'Native Module Integration', 'App Store Publishing'],
    caseStudySlugs: ['udhaar-book', 'lumida-wealth'],
    faqs: [
      { question: 'Why hire a freelance React Native developer?', answer: 'React Native lets a team share screens and business logic across iOS and Android while keeping platform-specific code where needed.' },
      { question: 'Can you integrate third-party APIs into React Native?', answer: 'Yes, I regularly integrate Stripe, Firebase, REST APIs, and GraphQL endpoints to power complex React Native applications.' }
    ]
  },
  {
    slug: 'hire-react-native-expert',
    title: 'Hire a React Native Expert',
    description: 'I help teams diagnose slow screens, manage local data and handle the differences between iOS and Android.',
    tags: ['React Native', 'Expert', 'Mobile Architecture', 'Enterprise'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'Offline access and app performance',
    capabilities: ['Architecture Design', 'State Management (Zustand/Redux)', 'Complex Animations', 'Offline Sync'],
    caseStudySlugs: ['udhaar-book'],
    faqs: [
      { question: 'What makes someone a React Native expert?', answer: 'An expert goes beyond building UI; they understand the React Native bridge, the Hermes engine, memory management, and how to write custom native code when necessary.' },
      { question: 'Do you offer code audits for existing React Native apps?', answer: 'Yes, I can audit your existing codebase for performance bottlenecks, memory leaks, and architectural flaws.' }
    ]
  },
  {
    slug: 'react-native-app-development-consultant',
    title: 'React Native App Development Consultant',
    description: 'I review your React Native code, identify fragile parts and recommend changes the team can make in stages.',
    tags: ['Consultant', 'React Native', 'Technical Leadership', 'Code Review'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'A second look at your mobile architecture',
    capabilities: ['Code Reviews', 'Team Mentorship', 'Architecture Planning', 'CI/CD Setup'],
    caseStudySlugs: ['lumida-wealth'],
    faqs: [
      { question: 'What does a React Native consultant do?', answer: 'I help teams establish best practices, design scalable architectures, set up CI/CD pipelines (like Fastlane), and unblock developers on complex technical challenges.' },
      { question: 'Can you help us migrate to React Native?', answer: 'Yes, I can design a strategy to incrementally adopt React Native within your existing native iOS or Android applications.' }
    ]
  },
  {
    slug: 'offline-first-react-native-developer',
    title: 'Offline-First React Native Developer',
    description: 'I design which records to store on the device and how to sync pending edits when the network returns.',
    tags: ['Offline-First', 'React Native', 'WatermelonDB', 'Sync'],
    icon: Database,
    showOnHomepage: false,
    metricDrivenHeader: 'Keep working when the connection drops',
    capabilities: ['WatermelonDB Integration', 'Optimistic UI Updates', 'Conflict Resolution', 'Background Sync'],
    caseStudySlugs: ['udhaar-book'],
    faqs: [
      { question: 'Why do I need an offline-first mobile app?', answer: 'For a warehouse or retail app, local storage can keep selected tasks available during an outage. We also need a plan for pending edits and conflicts when the connection returns.' },
      { question: 'How do you handle data sync when the connection returns?', answer: 'I build robust synchronization queues that resolve conflicts and push changes to your backend seamlessly in the background.' }
    ]
  },
  {
    slug: 'react-native-performance-optimization-expert',
    title: 'React Native Performance Optimization Expert',
    description: 'I profile startup, list rendering and memory use, then compare the same workflow before and after a change.',
    tags: ['Performance', 'React Native', 'Optimization', 'Profiling'],
    icon: Cpu,
    showOnHomepage: false,
    metricDrivenHeader: 'Find what slows the app down',
    capabilities: ['JS Thread Profiling', 'Memory Leak Detection', 'Re-render Optimization', 'Hermes Engine Tuning'],
    caseStudySlugs: ['udhaar-book'],
    faqs: [
      { question: 'Why is my React Native app lagging on Android?', answer: 'Android lag is often caused by heavy JS thread blocking or unoptimized lists. I use Flipper and Hermes profiling to identify and fix the exact bottleneck.' },
      { question: 'Can you improve my app startup time?', answer: 'I measure a cold start on a target device, then check which screens, libraries and requests can wait until after the first render.' }
    ]
  },
  {
    slug: 'senior-ios-android-react-native-engineer',
    title: 'Senior iOS & Android React Native Engineer',
    description: 'I build shared React Native screens and handle device permissions, native modules and release work on each platform.',
    tags: ['iOS', 'Android', 'Senior Engineer', 'React Native'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'Shared screens and platform-specific behavior',
    capabilities: ['iOS (Swift/Objective-C) Integration', 'Android (Kotlin/Java) Integration', 'App Store Connect', 'Google Play Console'],
    caseStudySlugs: ['lumida-wealth', 'udhaar-book'],
    faqs: [
      { question: 'Do you know native iOS and Android development?', answer: 'Yes, while I build primarily in React Native, I have the native expertise required to write custom bridges and debug Xcode/Android Studio build issues.' },
      { question: 'Can you handle the entire app publishing process?', answer: 'Absolutely. I manage certificates, provisioning profiles, and automated Fastlane deployments to both app stores.' }
    ]
  },
  {
    slug: 'react-native-migration-specialist',
    title: 'React Native Migration Specialist',
    description: 'I map dependencies and native features before moving screens and testing the new app alongside the existing one.',
    tags: ['Migration', 'React Native', 'Modernization', 'Legacy Code'],
    icon: Cloud,
    showOnHomepage: false,
    metricDrivenHeader: 'Move to React Native in stages',
    capabilities: ['Web to Mobile Migration', 'Legacy Version Upgrades', 'Cordova/Ionic to React Native', 'Brownfield Integration'],
    caseStudySlugs: ['saddar'],
    faqs: [
      { question: 'Can you upgrade my extremely old React Native app?', answer: 'Yes, upgrading older React Native versions (e.g., pre-0.60) is notoriously difficult. I specialize in resolving the dependency hell and migrating you to the latest architecture.' },
      { question: 'How do you migrate a web app to React Native?', answer: 'We share your core business logic and state management from the web, and rewrite the presentation layer using React Native UI components.' }
    ]
  },
  {
    slug: 'hire-expo-developer',
    title: 'Hire Expert Expo Developer',
    description: 'I configure Expo projects, native integrations and EAS builds for testing and store submission.',
    tags: ['Expo', 'EAS', 'React Native', 'Expo Router'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'Expo development and release builds',
    capabilities: ['Expo Router (File-based Routing)', 'EAS Build & Submit', 'OTA Updates', 'Custom Dev Clients'],
    caseStudySlugs: ['lumida-wealth'],
    faqs: [
      { question: 'Should I use Expo or bare React Native?', answer: 'I look at the native modules, build process and release needs first. Expo is a good starting point when it supports the integrations you need.' },
      { question: 'Can you add custom native code to an Expo app?', answer: 'Yes, using Expo Development Builds and Config Plugins, we can include any native iOS/Android library without ejecting from the Expo ecosystem.' }
    ]
  },
  {
    slug: 'freelance-mobile-app-developer-react-native',
    title: 'Freelance Mobile App Developer (React Native)',
    description: 'I work with you on the first user flow, implement it in React Native and prepare iOS and Android builds for review.',
    tags: ['Freelance', 'Mobile App', 'Startup', 'MVP'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'From an app idea to a store submission',
    capabilities: ['Prototyping & MVP', 'UI/UX Implementation', 'Backend API Integration', 'Launch Strategy'],
    caseStudySlugs: ['udhaar-book', 'lumida-wealth'],
    faqs: [
      { question: 'How long does it take to build a mobile MVP?', answer: 'Depending on complexity, a robust mobile MVP in React Native typically takes 4 to 8 weeks from design to app store submission.' },
      { question: 'Do you provide maintenance after launch?', answer: 'Yes, I offer ongoing retainer contracts to handle OS updates, new feature requests, and server maintenance.' }
    ]
  },
  {
    slug: 'b2b-mobile-app-developer',
    title: 'B2B Mobile App Developer',
    description: 'I build ordering, inventory and task screens for staff who work across locations and unreliable networks.',
    tags: ['B2B', 'Enterprise', 'React Native', 'Internal Tools'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'Mobile tools for teams in the field',
    capabilities: ['Role-Based Access Control', 'MDM Deployment', 'Enterprise SSO Integration', 'Complex Data Grids'],
    caseStudySlugs: ['saddar'],
    faqs: [
      { question: 'How do you distribute internal B2B apps?', answer: 'Internal B2B apps can be distributed via Apple Business Manager, Google Play Managed Enterprise, or directly via MDM (Mobile Device Management) solutions.' },
      { question: 'Are B2B apps secure enough for enterprise data?', answer: 'Yes, I implement keychain/keystore encryption, biometric locks, and strict OAuth2 authentication flows to protect proprietary data.' }
    ]
  },

  // --- NEXT.JS & REACT ---
  {
    slug: 'freelance-nextjs-developer',
    title: 'Freelance Next.js Developer',
    description: 'I build responsive sites with server rendering, metadata and page loading tailored to each route.',
    tags: ['Next.js', 'React', 'Freelance', 'Web Development'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'Next.js pages people can find and use',
    capabilities: ['Server-Side Rendering (SSR)', 'Static Site Generation (SSG)', 'Vercel Deployment', 'SEO Optimization'],
    caseStudySlugs: ['omnibid', 'borderless-ai'],
    faqs: [
      { question: 'Why should I hire a Next.js developer instead of standard React?', answer: 'Next.js provides Server-Side Rendering out of the box, which is critical for Google SEO and provides much faster initial page loads than standard React.' },
      { question: 'Can you migrate my existing React app to Next.js?', answer: 'Yes, I can incrementally migrate standard CRA (Create React App) projects to Next.js to immediately boost performance and SEO.' }
    ]
  },
  {
    slug: 'hire-nextjs-saas-developer',
    title: 'Hire Next.js SaaS Developer',
    description: 'I build Next.js products with sign-in, organization access, billing and customer dashboards.',
    tags: ['Next.js', 'SaaS', 'Stripe', 'Multi-tenant'],
    icon: Cloud,
    showOnHomepage: false,
    metricDrivenHeader: 'Subscriptions and customer accounts',
    capabilities: ['Stripe Billing Integration', 'NextAuth / Clerk Setup', 'Multi-tenant Database Design', 'Admin Dashboards'],
    caseStudySlugs: ['devfix', 'omnibid'],
    faqs: [
      { question: 'What is the best stack for a new SaaS?', answer: 'The modern standard is Next.js for the full-stack framework, PostgreSQL for the database (via Prisma), and Stripe for subscription billing.' },
      { question: 'How do you handle user authentication?', answer: 'I can use Auth.js for OAuth flows or Clerk and Supabase Auth for managed sign-in. The choice depends on the account model and integrations.' }
    ]
  },
  {
    slug: 'nextjs-app-router-expert',
    title: 'Next.js App Router Expert',
    description: 'I use the App Router to keep data access on the server and add client components where people interact with the page.',
    tags: ['App Router', 'Next.js 14', 'Server Components', 'React'],
    icon: Code,
    showOnHomepage: false,
    metricDrivenHeader: 'Server and client rendering in Next.js',
    capabilities: ['Pages to App Router Migration', 'React Server Components (RSC)', 'Server Actions', 'Streaming & Suspense'],
    caseStudySlugs: ['borderless-ai'],
    faqs: [
      { question: 'What are the benefits of the Next.js App Router?', answer: 'The App Router supports shared layouts, server components and streaming. I look at what needs to run in the browser before deciding how to split a page.' },
      { question: 'Can you migrate my Pages router app to the App router?', answer: 'Yes, I specialize in incrementally adopting the App Router, moving your most complex pages over one by one without breaking the app.' }
    ]
  },
  {
    slug: 'nextjs-performance-optimization-consultant',
    title: 'Next.js Performance Optimization Consultant',
    description: 'I review Core Web Vitals, network requests, images and JavaScript bundles, then measure the effect of each fix.',
    tags: ['Performance', 'Core Web Vitals', 'Next.js', 'LCP'],
    icon: Cpu,
    showOnHomepage: false,
    metricDrivenHeader: 'Measure where a page loses time',
    capabilities: ['Core Web Vitals Audit', 'Image Optimization', 'Dynamic Import / Code Splitting', 'Edge Caching'],
    caseStudySlugs: ['devfix'],
    faqs: [
      { question: 'Why is my Next.js site slow on mobile?', answer: 'Usually, it is due to unoptimized images, blocking third-party scripts, or rendering too many Client Components. I can audit and fix these bottlenecks.' },
      { question: 'How do you improve Largest Contentful Paint (LCP)?', answer: 'By preloading hero images, aggressively caching on the Vercel Edge Network, and ensuring critical CSS is inline.' }
    ]
  },
  {
    slug: 'react-to-nextjs-migration-expert',
    title: 'React to Next.js Migration Expert',
    description: 'I map existing routes, preserve important URLs and test rendering and data loading during the transition.',
    tags: ['Migration', 'React', 'Next.js', 'SEO'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'Move a React site one route at a time',
    capabilities: ['CRA to Next.js Migration', 'React Router Replacement', 'Client to Server State Refactoring', 'SEO Tag Generation'],
    caseStudySlugs: ['omnibid'],
    faqs: [
      { question: 'Will migrating to Next.js break my existing React code?', answer: 'Many components can stay as client components. Routing, browser-only dependencies and data fetching usually need a closer look.' },
      { question: 'Is the migration process risky for production apps?', answer: 'I test migrated routes on staging and compare key workflows before switching traffic.' }
    ]
  },
  {
    slug: 'freelance-react-developer',
    title: 'Freelance React Developer',
    description: 'I turn wireframes and designs into responsive forms, navigation and reusable interface components.',
    tags: ['React', 'Freelance', 'Frontend', 'TypeScript'],
    icon: Code,
    showOnHomepage: false,
    metricDrivenHeader: 'React screens built from your designs',
    capabilities: ['Complex UI Development', 'Custom Hooks', 'State Management', 'API Integration'],
    caseStudySlugs: ['borderless-ai', 'saddar'],
    faqs: [
      { question: 'Do you write tests for React components?', answer: 'Yes, I write unit tests using React Testing Library and end-to-end tests using Playwright or Cypress to ensure UI reliability.' },
      { question: 'What state management libraries do you prefer?', answer: 'For server-state I use React Query, and for local UI state I prefer the simplicity and performance of Zustand.' }
    ]
  },
  {
    slug: 'senior-react-frontend-engineer',
    title: 'Senior React Frontend Engineer',
    description: 'I help teams agree on component boundaries, state management and tests for shared features.',
    tags: ['React', 'Senior Engineer', 'Frontend Architecture', 'Leadership'],
    icon: Monitor,
    showOnHomepage: false,
    metricDrivenHeader: 'Shared components for growing React teams',
    capabilities: ['Frontend System Design', 'Component Library Creation', 'Code Reviews', 'Performance Auditing'],
    caseStudySlugs: ['devfix'],
    faqs: [
      { question: 'How do you ensure UI consistency across a large team?', answer: 'I build and enforce strict design systems, utilizing Storybook for component documentation and ESLint for code-style enforcement.' },
      { question: 'Can you lead a team of junior developers?', answer: 'Absolutely. I have extensive experience breaking down complex epics into Jira tasks and mentoring junior developers through pair programming and code reviews.' }
    ]
  },
  {
    slug: 'react-saas-frontend-developer',
    title: 'React SaaS Frontend Developer',
    description: 'I build tables, charts and filters around the questions users need to answer, including loading and error states.',
    tags: ['React', 'SaaS', 'Dashboards', 'B2B'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'Dashboards for business users',
    capabilities: ['Complex Data Grids (AG Grid/TanStack)', 'Data Visualization (Recharts/Chart.js)', 'Role-Based UI', 'Form Management (React Hook Form)'],
    caseStudySlugs: ['omnibid'],
    faqs: [
      { question: 'How do you handle massive datasets in React tables?', answer: 'I utilize TanStack Table with server-side pagination, virtualization, and strict memoization to ensure 60fps scrolling even with thousands of rows.' },
      { question: 'Do you build custom charts?', answer: 'Yes, I build highly interactive, accessible charts using libraries like Recharts or D3.js tailored to your SaaS metrics.' }
    ]
  },
  {
    slug: 'hire-typescript-react-developer',
    title: 'Hire TypeScript React Developer',
    description: 'I add TypeScript types to React components and API responses and validate external data at runtime.',
    tags: ['TypeScript', 'React', 'Type Safety', 'Frontend'],
    icon: Code,
    showOnHomepage: false,
    metricDrivenHeader: 'Catch data mismatches earlier',
    capabilities: ['Strict TypeScript Configuration', 'Generic Type Design', 'Zod Schema Validation', 'End-to-End Type Safety'],
    caseStudySlugs: ['borderless-ai', 'devfix'],
    faqs: [
      { question: 'Why is TypeScript important for React?', answer: 'Types help catch missing properties and incompatible component inputs during development. Runtime checks still matter when data comes from outside the app.' },
      { question: 'How do you handle API typings?', answer: 'I use tools like tRPC or Zod to create end-to-end type safety, ensuring the frontend instantly knows if the backend API response structure changes.' }
    ]
  },
  {
    slug: 'freelance-tailwind-react-developer',
    title: 'Freelance Tailwind React Developer',
    description: 'I translate design files into reusable components with consistent spacing, interaction states and mobile behavior.',
    tags: ['TailwindCSS', 'React', 'UI/UX', 'Design Systems'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'Responsive layouts with React and Tailwind',
    capabilities: ['Figma to React', 'Responsive Design', 'Dark Mode Implementation', 'Tailwind Config Architecture'],
    caseStudySlugs: ['borderless-ai', 'omnibid'],
    faqs: [
      { question: 'How do you implement a Figma design?', answer: 'I use the Figma layout, spacing and components as a reference, then check how they adapt to different screen sizes and content lengths.' },
      { question: 'How do you keep Tailwind classes clean?', answer: 'I use utility libraries like `clsx` and `tailwind-merge` to build reusable UI components (like buttons and inputs) that encapsulate the messy utility strings.' }
    ]
  },

  // --- BACKEND & NODE.JS ---
  {
    slug: 'hire-node-js-backend-developer',
    title: 'Hire Node.js Backend Developer',
    description: 'I design APIs, connect databases and move slower tasks to background workers.',
    tags: ['Node.js', 'Backend', 'API', 'Express'],
    icon: Server,
    showOnHomepage: false,
    metricDrivenHeader: 'Node.js services for web and mobile apps',
    capabilities: ['REST API Development', 'Authentication Strategies', 'Database Optimization', 'Server Deployment'],
    caseStudySlugs: ['saddar', 'udhaar-book'],
    faqs: [
      { question: 'Why choose Node.js for backend development?', answer: 'Node.js is highly efficient for I/O-heavy operations (like database queries and API requests) and allows your team to use JavaScript/TypeScript across the entire stack.' },
      { question: 'Can you optimize a slow Node.js API?', answer: 'Yes, I optimize APIs by implementing Redis caching, optimizing SQL queries, and utilizing Node.js worker threads for heavy computation.' }
    ]
  },
  {
    slug: 'freelance-nestjs-developer',
    title: 'Freelance NestJS Developer',
    description: 'I organize services around business rules, with validation at API boundaries and tests for the main workflows.',
    tags: ['NestJS', 'TypeScript', 'Enterprise', 'Backend'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'NestJS modules and data access',
    capabilities: ['Dependency Injection Architecture', 'Microservices', 'GraphQL Integration', 'Swagger Documentation'],
    caseStudySlugs: [],
    faqs: [
      { question: 'Why use NestJS instead of Express?', answer: 'NestJS forces a clean, modular architecture using Dependency Injection. This makes large codebases vastly easier to test, maintain, and scale across multiple developer teams.' },
      { question: 'Is NestJS good for microservices?', answer: 'Yes, NestJS has native, built-in support for microservice transport layers like RabbitMQ, Redis, and gRPC.' }
    ]
  },
  {
    slug: 'node-js-api-developer',
    title: 'Node.js API Developer',
    description: 'I build REST endpoints for web and mobile apps and document requests, error responses and authentication.',
    tags: ['API', 'Node.js', 'REST', 'GraphQL'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'API design and documentation',
    capabilities: ['API Rate Limiting', 'OAuth2 & JWT Auth', 'Input Validation (Zod/Joi)', 'API Versioning'],
    caseStudySlugs: ['saddar'],
    faqs: [
      { question: 'Do you build REST or GraphQL APIs?', answer: 'I build both. REST is great for standard resource architectures, while GraphQL is excellent when mobile clients need to request very specific, nested data graphs.' },
      { question: 'How do you secure your APIs?', answer: 'I implement strict CORS policies, JWT validation, rate limiting, and SQL injection prevention via ORMs to ensure maximum security.' }
    ]
  },
  {
    slug: 'hire-senior-backend-engineer-node',
    title: 'Hire Senior Backend Engineer (Node.js)',
    description: 'I trace slow Node.js requests, review queues and database access, and help plan changes around current traffic.',
    tags: ['Senior Engineer', 'Backend', 'Node.js', 'Architecture'],
    icon: Server,
    showOnHomepage: false,
    metricDrivenHeader: 'Backend performance and reliability',
    capabilities: ['System Architecture', 'Database Migration Strategy', 'Docker Containerization', 'AWS / Cloud Deployment'],
    caseStudySlugs: ['devfix'],
    faqs: [
      { question: 'Can you handle devops and deployment?', answer: 'Yes, as a senior backend engineer, I write Dockerfiles, configure CI/CD pipelines via GitHub Actions, and deploy to AWS or Vercel.' },
      { question: 'How do you handle database migrations without downtime?', answer: 'I plan backward-compatible schema changes, test migrations on staging and check for locks. Some changes still require a maintenance window.' }
    ]
  },
  {
    slug: 'postgresql-database-architect',
    title: 'PostgreSQL Database Architect',
    description: 'I design PostgreSQL tables and indexes and inspect query plans to understand where requests spend time.',
    tags: ['PostgreSQL', 'Database Design', 'SQL', 'Prisma'],
    icon: Database,
    showOnHomepage: false,
    metricDrivenHeader: 'Data models, migrations and query plans',
    capabilities: ['Schema Normalization', 'Index Optimization', 'Complex SQL Joins', 'Prisma / Drizzle ORM Setup'],
    caseStudySlugs: ['omnibid'],
    faqs: [
      { question: 'Why PostgreSQL over NoSQL (like MongoDB)?', answer: 'I prefer PostgreSQL when records have relationships and several updates need to succeed together. Document databases can suit data that is usually read as a single unit.' },
      { question: 'Can you optimize slow database queries?', answer: 'Yes, I analyze query execution plans (EXPLAIN ANALYZE) to add appropriate B-Tree or Hash indexes and rewrite inefficient joins.' }
    ]
  },
  
  // --- FULL STACK ---
  {
    slug: 'hire-full-stack-typescript-developer',
    title: 'Hire Full-Stack TypeScript Developer',
    description: 'I share types across application layers and validate incoming data where it enters the system.',
    tags: ['TypeScript', 'Full Stack', 'React', 'Node.js'],
    icon: Code,
    showOnHomepage: false,
    metricDrivenHeader: 'TypeScript across the database, API and UI',
    capabilities: ['tRPC Integration', 'Prisma ORM', 'Shared Type Libraries', 'Full-Stack Testing'],
    caseStudySlugs: ['borderless-ai', 'devfix'],
    faqs: [
      { question: 'What is the benefit of full-stack TypeScript?', answer: 'By using TypeScript on both the frontend and backend, we can share data models. If a database column changes, the frontend code immediately throws an error during development, preventing production crashes.' },
      { question: 'Do you use tRPC?', answer: 'Yes. For a TypeScript client and server, tRPC can share procedure types so changes to a response show up during development.' }
    ]
  },
  {
    slug: 'remote-full-stack-engineer-react-node',
    title: 'Remote Full-Stack Engineer (React & Node)',
    description: 'I work on React and Node.js features, review pull requests and document decisions so teammates can pick up the work.',
    tags: ['Remote', 'Full Stack', 'React', 'Node.js'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'A remote engineer for your product team',
    capabilities: ['Async Communication', 'React Frontend Dev', 'Node.js Backend Dev', 'Agile Delivery'],
    caseStudySlugs: ['lumida-wealth'],
    faqs: [
      { question: 'Are you comfortable working completely remotely?', answer: 'Yes, I have years of experience operating in remote-first environments, prioritizing clear written communication and overlapping hours for critical meetings.' },
      { question: 'Can you manage both frontend and backend tasks independently?', answer: 'Absolutely. I can take a feature ticket, design the database schema, write the API, and build the React UI without needing another engineer.' }
    ]
  },
  {
    slug: 'freelance-full-stack-saas-developer',
    title: 'Freelance Full-Stack SaaS Developer',
    description: 'I help define the first customer workflow, then build accounts, a dashboard, subscriptions and deployment.',
    tags: ['SaaS', 'Full Stack', 'Freelance', 'Next.js'],
    icon: Cloud,
    showOnHomepage: false,
    metricDrivenHeader: 'A first SaaS release with billing',
    capabilities: ['Stripe Integration', 'Tenant Isolation', 'User Onboarding Flows', 'SaaS Metrics Tracking'],
    caseStudySlugs: ['omnibid', 'devfix'],
    faqs: [
      { question: 'Can you integrate Stripe for subscription billing?', answer: 'Yes, I implement Stripe Checkout, Customer Portals, and secure Webhooks to automatically manage subscription lifecycles.' },
      { question: 'How do you handle multi-tenancy?', answer: 'I use PostgreSQL row-level security or foreign key tenant isolation to ensure user data is completely segregated and secure.' }
    ]
  },
  {
    slug: 'hire-mern-stack-developer-senior',
    title: 'Hire Senior MERN Stack Developer',
    description: 'I develop MERN applications and work on existing codebases where API responses, database queries or screens need attention.',
    tags: ['MERN Stack', 'MongoDB', 'React', 'Node.js'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'MongoDB, Express, React and Node.js',
    capabilities: ['MongoDB Aggregations', 'Express APIs', 'React SPA', 'Mongoose Modeling'],
    caseStudySlugs: ['saddar'],
    faqs: [
      { question: 'Do you still build with the MERN stack?', answer: 'Yes, while I often recommend PostgreSQL (Next.js/Postgres), the MERN stack remains incredibly powerful for document-heavy applications and rapid prototyping.' },
      { question: 'Can you migrate a MERN app to Next.js?', answer: 'Yes, I frequently help clients migrate the "R" (React) in MERN to Next.js for vastly improved SEO and performance.' }
    ]
  },
  {
    slug: 'startup-mvp-full-stack-developer',
    title: 'Startup MVP Full-Stack Developer',
    description: 'We choose one problem to solve, agree on what a successful test looks like and build a working version for feedback.',
    tags: ['MVP', 'Startup', 'Full Stack', 'Rapid Prototyping'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'An MVP your first users can try',
    capabilities: ['Rapid Prototyping', 'Lean Architecture', 'Core Feature Focus', 'Analytics Setup'],
    caseStudySlugs: ['omnibid', 'borderless-ai'],
    faqs: [
      { question: 'How fast can you build an MVP?', answer: 'Depending on the feature set, a robust, production-ready MVP can be designed, built, and launched in 4 to 8 weeks.' },
      { question: 'Will the MVP code be scalable later?', answer: 'Yes. Unlike low-code tools, I build MVPs using Next.js and PostgreSQL. It is a true codebase that your future engineering team can easily scale.' }
    ]
  },

  // --- AI, LLMs & RAG ---
  {
    slug: 'freelance-ai-engineer',
    title: 'Freelance AI Engineer',
    description: 'I build search, extraction and summarization features and test the responses against examples you provide.',
    tags: ['AI', 'Freelance', 'LLMs', 'Automation'],
    icon: Cpu,
    showOnHomepage: false,
    metricDrivenHeader: 'AI features for existing products',
    capabilities: ['OpenAI Integration', 'Prompt Engineering', 'AI Feature Design', 'API Cost Optimization'],
    caseStudySlugs: ['borderless-ai', 'devfix'],
    faqs: [
      { question: 'What does a freelance AI engineer actually do?', answer: 'I bridge the gap between raw AI models (like ChatGPT) and your software by building the backend prompts, context windows, and user interfaces required to make the AI actually useful for your customers.' },
      { question: 'Can you add AI to an existing app?', answer: 'Absolutely. I can build microservices or serverless functions that add AI capabilities (like summarizing data or generating reports) to your existing legacy app.' }
    ]
  },
  {
    slug: 'hire-openai-api-developer',
    title: 'Hire OpenAI API Developer',
    description: 'I integrate the OpenAI API into your backend, handle structured output and connect model calls to approved functions.',
    tags: ['OpenAI API', 'GPT-4', 'API Development', 'Streaming'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'Model calls, tools and streaming responses',
    capabilities: ['Structured Outputs (JSON)', 'Token Streaming', 'Vision API', 'Whisper Integration'],
    caseStudySlugs: ['lumida-wealth', 'borderless-ai'],
    faqs: [
      { question: 'How do you ensure the OpenAI API returns reliable data?', answer: 'I use structured outputs and Zod to validate the shape of a response. I check important values separately against source data and route uncertain results for review.' },
      { question: 'Can you make the AI response type out smoothly?', answer: 'Yes, I implement Server-Sent Events (SSE) to stream tokens to the frontend, creating a fast, ChatGPT-like typing experience.' }
    ]
  },
  {
    slug: 'ai-saas-mvp-developer',
    title: 'AI SaaS MVP Developer',
    description: 'I build a working example before adding the account management, billing and monitoring needed for a SaaS release.',
    tags: ['AI SaaS', 'MVP', 'Next.js', 'LLMs'],
    icon: Cloud,
    showOnHomepage: false,
    metricDrivenHeader: 'Test the core AI feature first',
    capabilities: ['Next.js App Setup', 'AI Text/Image Generation', 'Stripe Billing', 'User Auth'],
    caseStudySlugs: ['omnibid', 'devfix'],
    faqs: [
      { question: 'Can you build an "AI Wrapper" SaaS?', answer: 'Yes, but I focus on adding deep value via RAG, complex prompt chaining, and great UI/UX so your product isn\'t easily replaced by ChatGPT.' },
      { question: 'How do you manage API costs per user?', answer: 'I implement database-backed token tracking. When a user generates content, we calculate the OpenAI token cost and deduct it from their Stripe subscription allowance.' }
    ]
  },
  {
    slug: 'rag-application-developer',
    title: 'RAG Application Developer (Retrieval-Augmented Generation)',
    description: 'I build retrieval pipelines that select relevant passages for a model and let users open the source material.',
    tags: ['RAG', 'Vector DB', 'pgvector', 'Semantic Search'],
    icon: Database,
    showOnHomepage: false,
    metricDrivenHeader: 'Search your own documents',
    capabilities: ['Document Parsing (PDF/Docx)', 'Embedding Generation', 'Vector Search', 'Context Injection'],
    caseStudySlugs: ['borderless-ai'],
    faqs: [
      { question: 'What is a RAG application?', answer: 'RAG allows an AI to search your private documents (like company policies or past tickets) and use that specific information to answer user questions accurately.' },
      { question: 'Which vector database is best for RAG?', answer: 'For Postgres-heavy apps, I use `pgvector` to keep relational and vector data together. For massive scale, I use Pinecone.' }
    ]
  },
  {
    slug: 'langchain-node-js-developer',
    title: 'LangChain Node.js Developer',
    description: 'I use LangChain.js to connect retrieval, model calls and tools, with checks between steps.',
    tags: ['LangChain', 'Node.js', 'TypeScript', 'AI Workflows'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'Multi-step workflows in Node.js',
    capabilities: ['Prompt Chaining', 'Agentic Workflows', 'Conversation Memory', 'Tool/Function Execution'],
    caseStudySlugs: ['devfix'],
    faqs: [
      { question: 'Why use LangChain instead of direct API calls?', answer: 'LangChain provides a unified interface for swapping models (e.g., moving from OpenAI to Anthropic) and includes built-in tools for document chunking, memory, and multi-step agent reasoning.' },
      { question: 'Do you use LangChain or Vercel AI SDK?', answer: 'I use both. Vercel AI SDK is best for frontend streaming, while LangChain.js is excellent for complex backend reasoning pipelines.' }
    ]
  },
  {
    slug: 'llm-integration-consultant',
    title: 'LLM Integration Consultant',
    description: 'I compare model quality, cost and latency on representative tasks before recommending an integration.',
    tags: ['LLM', 'Consultant', 'Enterprise Strategy', 'AI Security'],
    icon: Server,
    showOnHomepage: false,
    metricDrivenHeader: 'Choosing how to use a language model',
    capabilities: ['Architecture Review', 'Data Privacy Strategy', 'Model Selection (Open vs Closed)', 'Cost Audits'],
    caseStudySlugs: ['lumida-wealth'],
    faqs: [
      { question: 'How do we prevent the AI from leaking private data?', answer: 'We implement strict data masking before sending prompts to external APIs, or we deploy open-source models (like Llama 3) locally within your VPC.' },
      { question: 'Which LLM is best for coding tasks vs writing?', answer: 'Currently, Anthropic Claude 3.5 Sonnet excels at coding and formatting, while GPT-4o is excellent for general reasoning and API tool usage. I help you route to the right model.' }
    ]
  },
  {
    slug: 'custom-ai-chatbot-developer',
    title: 'Custom AI Chatbot Developer',
    description: 'I connect chat to your help articles or internal documents and plan what to do when there is no clear answer.',
    tags: ['Chatbot', 'AI Assistant', 'Customer Service', 'Web'],
    icon: Smartphone,
    showOnHomepage: false,
    metricDrivenHeader: 'A chatbot that can hand a question to a person',
    capabilities: ['Custom UI Chat Interfaces', 'Conversation History', 'Human Handoff', 'Knowledge Base Integration'],
    caseStudySlugs: ['borderless-ai'],
    faqs: [
      { question: 'Is this better than standard Intercom/Zendesk bots?', answer: 'Yes. Instead of rigid decision trees, an LLM chatbot understands natural language nuances, corrects typos, and can synthesize answers from multiple internal documents instantly.' },
      { question: 'Can the chatbot take actions?', answer: 'Yes, using function calling, the chatbot can actually trigger API requests (like "Cancel my order" or "Book a meeting") directly within the chat.' }
    ]
  },
  {
    slug: 'freelance-ai-agent-developer',
    title: 'Freelance AI Agent Developer',
    description: 'I define which functions an agent can call and where the workflow should stop for human approval.',
    tags: ['AI Agents', 'Autonomous', 'Multi-Agent', 'Workflows'],
    icon: Cpu,
    showOnHomepage: false,
    metricDrivenHeader: 'Tools and permissions for AI agents',
    capabilities: ['Multi-Agent Architecture', 'Web Browsing Tools', 'Code Execution Sandboxes', 'Self-Correction Loops'],
    caseStudySlugs: ['devfix'],
    faqs: [
      { question: 'What is the difference between a chatbot and an AI agent?', answer: 'A chatbot waits for you to ask a question. An AI agent is given a high-level goal (e.g., "Research these 5 companies") and autonomously plans, executes tools, and reviews its own work until finished.' },
      { question: 'How do you prevent agents from getting stuck in loops?', answer: 'I implement maximum iteration limits, deterministic fallback tools, and "human-in-the-loop" approval gates for critical actions.' }
    ]
  },
  {
    slug: 'pgvector-database-expert',
    title: 'pgvector Database Expert',
    description: 'I use pgvector to search embeddings alongside relational data and tune indexes for the queries your product runs.',
    tags: ['pgvector', 'PostgreSQL', 'Vector Search', 'Embeddings'],
    icon: Database,
    showOnHomepage: false,
    metricDrivenHeader: 'Vector search inside PostgreSQL',
    capabilities: ['pgvector Extension Setup', 'Cosine Similarity Search', 'HNSW Indexing', 'Prisma Integration'],
    caseStudySlugs: ['omnibid'],
    faqs: [
      { question: 'Why use pgvector instead of Pinecone?', answer: 'pgvector allows you to keep your standard app data (users, posts) and your AI vectors in the exact same database. This allows for powerful queries that combine keyword filtering with semantic search.' },
      { question: 'Is pgvector fast enough for production?', answer: 'Yes, with the recent addition of HNSW (Hierarchical Navigable Small World) indexes, pgvector can query millions of embeddings in milliseconds.' }
    ]
  },
  {
    slug: 'ai-automation-developer',
    title: 'AI Automation Developer',
    description: 'I build workflows for invoice extraction and email sorting that flag uncertain results for review.',
    tags: ['Automation', 'AI', 'Data Extraction', 'Workflow'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'Document processing and review queues',
    capabilities: ['Unstructured Data Extraction', 'Automated Email Parsing', 'PDF OCR & LLM Analysis', 'Webhook Web-scraping'],
    caseStudySlugs: ['devfix'],
    faqs: [
      { question: 'Can AI extract data from messy PDFs?', answer: 'OCR and vision models can extract fields such as invoice totals. Scans and unusual layouts can introduce errors, so I validate values and flag uncertain records.' },
      { question: 'Do you integrate with tools like n8n or Make?', answer: 'Yes, I frequently use n8n to orchestrate complex API automations, dropping custom Node.js and AI scripts directly into the visual workflow.' }
    ]
  },

  // --- CONSULTING, REMOTE & MISC ---
  {
    slug: 'hire-remote-senior-software-engineer',
    title: 'Hire Remote Senior Software Engineer',
    description: 'I join product teams for web, mobile and backend work, with written updates and agreed meeting times.',
    tags: ['Remote', 'Senior Engineer', 'Global Team', 'Communication'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'Remote collaboration across time zones',
    capabilities: ['Async Workflows', 'Code Quality Standards', 'Technical Documentation', 'Cross-Timezone Collaboration'],
    caseStudySlugs: ['lumida-wealth', 'saddar'],
    faqs: [
      { question: 'How do you ensure accountability working remotely?', answer: 'I believe in hyper-visibility. I push code frequently, write detailed Pull Request descriptions, and over-communicate project status in Slack or Jira.' },
      { question: 'Do you speak fluent English?', answer: 'Yes, I possess full professional proficiency in English and regularly collaborate directly with US and EU-based founders and stakeholders.' }
    ]
  },
  {
    slug: 'freelance-software-architect',
    title: 'Freelance Software Architect',
    description: 'I review requirements, map data flows and recommend an API, database and deployment approach.',
    tags: ['Software Architect', 'System Design', 'Consulting', 'Infrastructure'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'A technical plan before development starts',
    capabilities: ['System Design (Draw.io/Eraser)', 'Tech Stack Selection', 'Database Normalization', 'Scalability Planning'],
    caseStudySlugs: ['borderless-ai', 'omnibid'],
    faqs: [
      { question: 'Why do I need a software architect?', answer: 'Choosing the wrong database or framework early on can cost months of rewrite time later. An architect ensures your technical choices align with your business goals and scale.' },
      { question: 'Do you just draw diagrams, or do you code?', answer: 'I am a hands-on architect. I design the system, but I also write the core boilerplates, setup the CI/CD, and establish the patterns for the rest of the team to follow.' }
    ]
  },
  {
    slug: 'fractional-cto-react-node',
    title: 'Fractional CTO (React & Node.js)',
    description: 'I can help founders review technical plans, assess vendors and guide an engineering team through architecture decisions.',
    tags: ['Fractional CTO', 'Leadership', 'React', 'Node.js'],
    icon: Monitor,
    showOnHomepage: false,
    metricDrivenHeader: 'Part-time technical leadership',
    capabilities: ['Vendor Management', 'Technical Hiring', 'Sprint Planning', 'Code Audits'],
    caseStudySlugs: ['lumida-wealth'],
    faqs: [
      { question: 'What is a Fractional CTO?', answer: 'A Fractional CTO serves as your part-time technical co-founder. I help non-technical founders make critical tech decisions without the cost of a full-time executive salary.' },
      { question: 'Can you interview developers for my team?', answer: 'Yes, I conduct rigorous technical interviews to ensure you are hiring competent engineers who fit your stack and culture.' }
    ]
  },
  {
    slug: 'b2b-saas-developer-for-hire',
    title: 'B2B SaaS Developer for Hire',
    description: 'I build B2B products with team invitations, roles and access checks for each customer account.',
    tags: ['B2B', 'SaaS', 'Enterprise', 'Multi-tenant'],
    icon: Cloud,
    showOnHomepage: false,
    metricDrivenHeader: 'Organization accounts and permissions',
    capabilities: ['Organization/Team Management', 'Role-Based Access Control (RBAC)', 'Audit Logging', 'SOC2 Compliant Architecture Patterns'],
    caseStudySlugs: ['saddar', 'omnibid'],
    faqs: [
      { question: 'How is B2B SaaS different from B2C?', answer: 'B2B requires "Organization" level data architecture. Users belong to Teams, and data must be strictly scoped to the Team level rather than just the individual User.' },
      { question: 'Can you implement complex user permissions?', answer: 'Yes, I implement granular RBAC (Role-Based Access Control) ensuring Admins, Editors, and Viewers only access exactly what they are permitted to.' }
    ]
  },
  {
    slug: 'fintech-app-developer-react-native',
    title: 'Fintech App Developer (React Native & Node.js)',
    description: 'My experience includes credit records at Udhaar Book and portfolio tracking at Lumida Wealth. I build mobile screens and the APIs behind them.',
    tags: ['Fintech', 'React Native', 'Security', 'Ledger'],
    icon: Database,
    showOnHomepage: false,
    metricDrivenHeader: 'Mobile payments and ledger workflows',
    capabilities: ['Ledger Database Design', 'Transaction Safety (ACID)', 'Plaid / Stripe Integration', 'Biometric App Security'],
    caseStudySlugs: ['lumida-wealth', 'udhaar-book'],
    faqs: [
      { question: 'What if only one part of a transfer succeeds?', answer: 'I use PostgreSQL transactions to group related updates. If a debit or credit fails, the transaction rolls back. Backup and recovery planning are separate tasks.' },
      { question: 'Are your React Native apps secure enough for Fintech?', answer: 'Yes, I implement secure keystores, prevent screen recording/screenshots on sensitive views, and obfuscate the JavaScript bundle for maximum security.' }
    ]
  },
  {
    slug: 'multi-tenant-saas-architect',
    title: 'Multi-Tenant SaaS Architect',
    description: 'I design how tenant identity, permissions, database queries and custom domains work together in a SaaS product.',
    tags: ['Multi-tenant', 'SaaS', 'Architecture', 'Next.js'],
    icon: Layers,
    showOnHomepage: false,
    metricDrivenHeader: 'Data boundaries between customers',
    capabilities: ['Postgres RLS', 'Subdomain Routing (Vercel)', 'Tenant-Specific Styling', 'Shared vs Isolated Database Strategies'],
    caseStudySlugs: ['omnibid'],
    faqs: [
      { question: 'Should we use one database or multiple databases for our tenants?', answer: 'A shared database can simplify operations. Separate databases can help when customers have different isolation or hosting requirements. I weigh those needs against migration and support costs.' },
      { question: 'Can you implement custom subdomains (e.g., tenant.myapp.com)?', answer: 'Yes, utilizing Next.js middleware and Vercel\'s wildcard domains, I can route users dynamically based on their subdomain.' }
    ]
  },
  {
    slug: 'stripe-integration-expert',
    title: 'Stripe Integration Expert',
    description: 'I integrate Stripe Checkout, recurring plans and metered billing, with webhook handling for renewals and failed payments.',
    tags: ['Stripe', 'Billing', 'SaaS', 'API'],
    icon: Code,
    showOnHomepage: false,
    metricDrivenHeader: 'Subscriptions and payment events',
    capabilities: ['Stripe Checkout', 'Customer Portal', 'Metered / Usage-Based Billing', 'Webhook Security (Signature Verification)'],
    caseStudySlugs: ['devfix'],
    faqs: [
      { question: 'Can you handle usage-based (metered) billing for AI apps?', answer: 'Yes, I integrate Stripe Metered Billing. We report the exact number of AI tokens a user consumes to Stripe via API, and Stripe automatically bills them at the end of the month.' },
      { question: 'How do you prevent users from bypassing paywalls?', answer: 'By never trusting the frontend. Access is strictly validated on the backend API using the customer\'s real-time Stripe subscription status.' }
    ]
  },
  {
    slug: 'vercel-deployment-expert',
    title: 'Vercel Deployment & Infrastructure Expert',
    description: 'I review function execution, caching and bandwidth on Vercel to identify where requests spend time and money.',
    tags: ['Vercel', 'DevOps', 'Next.js', 'Serverless'],
    icon: Cloud,
    showOnHomepage: false,
    metricDrivenHeader: 'Understand your hosting bill',
    capabilities: ['Edge Functions', 'Vercel KV / Blob', 'Custom Domain Config', 'Serverless Cold-Start Optimization'],
    caseStudySlugs: ['borderless-ai', 'omnibid'],
    faqs: [
      { question: 'Why is my Vercel bill so high?', answer: 'Often it is due to unoptimized images eating bandwidth, or slow database queries keeping serverless functions running too long. I audit and fix these inefficiencies.' },
      { question: 'Can you optimize cold starts on serverless APIs?', answer: 'Yes, by reducing dependency weight, utilizing the Edge Runtime where possible, and keeping database connections pooled properly (via Prisma Accelerate or PgBouncer).' }
    ]
  },
  {
    slug: 'hire-pakistan-senior-software-engineer',
    title: 'Senior Software Engineer with experience in Pakistan',
    description: 'I’ve worked on ledger, retail and B2B products in Pakistan. I’m based in Kuala Lumpur and work remotely with international teams.',
    tags: ['Remote', 'Pakistan', 'Senior Engineer', 'Outsourcing'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'Experience with Pakistani product teams',
    capabilities: ['Fluent English Communication', 'US/EU Timezone Overlap', 'React, Node.js and TypeScript', 'Independent delivery'],
    caseStudySlugs: ['lumida-wealth', 'saddar'],
    faqs: [
      { question: 'Is the time difference a problem for US/EU clients?', answer: 'I’m based in UTC+8. Tell me which meetings need live attendance so we can agree on a workable schedule.' },
      { question: 'How does payment work for international contracts?', answer: 'We agree on a payment method before starting. Options include bank transfer, Deel, Payoneer or Wise, depending on availability.' }
    ]
  },
  {
    slug: 'remote-asian-timezone-senior-developer',
    title: 'Remote Senior Developer in UTC+8',
    description: 'I work in UTC+8. We can agree on meeting times and use written handovers so work can continue across time zones.',
    tags: ['Remote', 'Asia Timezone', 'Follow-The-Sun', 'Development'],
    icon: Globe,
    showOnHomepage: false,
    metricDrivenHeader: 'Remote engineering from Kuala Lumpur',
    capabilities: ['Async Handoffs', 'Issue investigation', 'Independent Problem Solving', 'Clear Documentation'],
    caseStudySlugs: ['udhaar-book', 'saddar'],
    faqs: [
      { question: 'What is "follow-the-sun" development?', answer: 'Teams in different time zones leave a written handover with the next task, open questions and relevant pull requests. That lets someone pick up the work during their own day.' },
      { question: 'Can you work independently?', answer: 'Yes. I can review an existing codebase, identify missing requirements and propose an approach. I flag decisions that need product input.' }
    ]
  },
  {
    slug: 'ai-workflow-automation',
    title: 'AI Workflow Automation & Agentic Systems Engineer',
    description: 'I connect models to APIs and background jobs. Code validates inputs and proposed changes, and uncertain cases can go to a reviewer.',
    tags: ['AI Automation', 'Agentic Workflows', 'LangChain', 'Node.js', 'Python', 'Docker', 'OpenAI API', 'MCP', 'Tool Calling'],
    icon: Sparkles,
    showOnHomepage: false,
    metricDrivenHeader: 'Checks before an AI action runs',
    capabilities: [
      'Deterministic Safety Gates & Anti-Hallucination Layers',
      'Docker-Sandboxed Autonomous Code Execution',
      'Custom Webhook & API Pipeline Orchestration',
      'LLM Tool Calling & Structured JSON Schemas',
      'Self-Healing Data Extraction & Web Scrapers'
    ],
    caseStudySlugs: ['omnibid', 'devfix'],
    faqs: [
      {
        question: 'How do you check AI output before taking action?',
        answer: 'I validate the response structure, check important values against source records and route uncertain cases for review. Models can still make mistakes.'
      },
      {
        question: 'What platforms and tools do you use for AI automation?',
        answer: 'I use Node.js, TypeScript or Python for the workflow, LangChain or LlamaIndex for retrieval, MCP for tools and Docker for isolated tasks.'
      },
      {
        question: 'Can you automate complex multi-step developer workflows?',
        answer: 'In DevFix, the tool reads a build failure, tries a patch in Docker and reruns the build. Passing that check establishes that the code compiles.'
      },
      {
        question: 'How do you handle API cost control and rate limiting?',
        answer: 'I filter invalid requests before model calls, cache suitable replies and track token use. Smaller models can handle simpler tasks.'
      }
    ]
  }
]
