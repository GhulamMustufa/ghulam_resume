// Legacy thin service pages consolidated into 8 deep hubs (Phase 3, Dec 2026).
// Every old slug 301-redirects to its hub anchor; keyword-variant titles are
// preserved as H2 sections on the hub so search surface is not lost.
export type LegacyService = { slug: string; title: string; hub: string }

export const legacySeoServices: LegacyService[] = [
  {
    "slug": "freelance-react-native-developer",
    "title": "Freelance React Native Developer",
    "hub": "react-native-development"
  },
  {
    "slug": "hire-react-native-expert",
    "title": "Hire a React Native Expert",
    "hub": "react-native-development"
  },
  {
    "slug": "react-native-app-development-consultant",
    "title": "React Native App Development Consultant",
    "hub": "react-native-development"
  },
  {
    "slug": "offline-first-react-native-developer",
    "title": "Offline-First React Native Developer",
    "hub": "react-native-development"
  },
  {
    "slug": "react-native-performance-optimization-expert",
    "title": "React Native Performance Optimization Expert",
    "hub": "react-native-development"
  },
  {
    "slug": "senior-ios-android-react-native-engineer",
    "title": "Senior iOS & Android React Native Engineer",
    "hub": "react-native-development"
  },
  {
    "slug": "react-native-migration-specialist",
    "title": "React Native Migration Specialist",
    "hub": "react-native-development"
  },
  {
    "slug": "hire-expo-developer",
    "title": "Hire Expert Expo Developer",
    "hub": "react-native-development"
  },
  {
    "slug": "freelance-mobile-app-developer-react-native",
    "title": "Freelance Mobile App Developer (React Native)",
    "hub": "react-native-development"
  },
  {
    "slug": "b2b-mobile-app-developer",
    "title": "B2B Mobile App Developer",
    "hub": "react-native-development"
  },
  {
    "slug": "freelance-nextjs-developer",
    "title": "Freelance Next.js Developer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "hire-nextjs-saas-developer",
    "title": "Hire Next.js SaaS Developer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "nextjs-app-router-expert",
    "title": "Next.js App Router Expert",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "nextjs-performance-optimization-consultant",
    "title": "Next.js Performance Optimization Consultant",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "react-to-nextjs-migration-expert",
    "title": "React to Next.js Migration Expert",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "freelance-react-developer",
    "title": "Freelance React Developer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "senior-react-frontend-engineer",
    "title": "Senior React Frontend Engineer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "react-saas-frontend-developer",
    "title": "React SaaS Frontend Developer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "hire-typescript-react-developer",
    "title": "Hire TypeScript React Developer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "freelance-tailwind-react-developer",
    "title": "Freelance Tailwind React Developer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "hire-node-js-backend-developer",
    "title": "Hire Node.js Backend Developer",
    "hub": "node-backend-development"
  },
  {
    "slug": "freelance-nestjs-developer",
    "title": "Freelance NestJS Developer",
    "hub": "node-backend-development"
  },
  {
    "slug": "node-js-api-developer",
    "title": "Node.js API Developer",
    "hub": "node-backend-development"
  },
  {
    "slug": "hire-senior-backend-engineer-node",
    "title": "Hire Senior Backend Engineer (Node.js)",
    "hub": "node-backend-development"
  },
  {
    "slug": "postgresql-database-architect",
    "title": "PostgreSQL Database Architect",
    "hub": "node-backend-development"
  },
  {
    "slug": "hire-full-stack-typescript-developer",
    "title": "Hire Full-Stack TypeScript Developer",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "remote-full-stack-engineer-react-node",
    "title": "Remote Full-Stack Engineer (React & Node)",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "freelance-full-stack-saas-developer",
    "title": "Freelance Full-Stack SaaS Developer",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "hire-mern-stack-developer-senior",
    "title": "Hire Senior MERN Stack Developer",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "startup-mvp-full-stack-developer",
    "title": "Startup MVP Full-Stack Developer",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "freelance-ai-engineer",
    "title": "Freelance AI Engineer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "hire-openai-api-developer",
    "title": "Hire OpenAI API Developer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "ai-saas-mvp-developer",
    "title": "AI SaaS MVP Developer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "rag-application-developer",
    "title": "RAG Application Developer (Retrieval-Augmented Generation)",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "langchain-node-js-developer",
    "title": "LangChain Node.js Developer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "llm-integration-consultant",
    "title": "LLM Integration Consultant",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "custom-ai-chatbot-developer",
    "title": "Custom AI Chatbot Developer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "freelance-ai-agent-developer",
    "title": "Freelance AI Agent Developer",
    "hub": "ai-automation-agents"
  },
  {
    "slug": "pgvector-database-expert",
    "title": "pgvector Database Expert",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "ai-automation-developer",
    "title": "AI Automation Developer",
    "hub": "ai-automation-agents"
  },
  {
    "slug": "hire-remote-senior-software-engineer",
    "title": "Hire Remote Senior Software Engineer",
    "hub": "hire-senior-software-engineer"
  },
  {
    "slug": "freelance-software-architect",
    "title": "Freelance Software Architect",
    "hub": "hire-senior-software-engineer"
  },
  {
    "slug": "fractional-cto-react-node",
    "title": "Fractional CTO (React & Node.js)",
    "hub": "hire-senior-software-engineer"
  },
  {
    "slug": "b2b-saas-developer-for-hire",
    "title": "B2B SaaS Developer for Hire",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "fintech-app-developer-react-native",
    "title": "Fintech App Developer (React Native & Node.js)",
    "hub": "fintech-saas-architecture"
  },
  {
    "slug": "multi-tenant-saas-architect",
    "title": "Multi-Tenant SaaS Architect",
    "hub": "fintech-saas-architecture"
  },
  {
    "slug": "stripe-integration-expert",
    "title": "Stripe Integration Expert",
    "hub": "fintech-saas-architecture"
  },
  {
    "slug": "vercel-deployment-expert",
    "title": "Vercel Deployment & Infrastructure Expert",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "hire-pakistan-senior-software-engineer",
    "title": "Hire Senior Software Engineer (Pakistan)",
    "hub": "hire-senior-software-engineer"
  },
  {
    "slug": "remote-asian-timezone-senior-developer",
    "title": "Remote Asian Timezone Senior Developer",
    "hub": "hire-senior-software-engineer"
  },
  {
    "slug": "ai-workflow-automation",
    "title": "AI Workflow Automation & Agentic Systems Engineer",
    "hub": "ai-automation-agents"
  }
]

// Older portfolio service slugs that also consolidated into the hubs.
export const legacyPortfolioServices: LegacyService[] = [
  {
    "slug": "saas-web-apps",
    "title": "SaaS & Web Apps",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "mobile-apps",
    "title": "Mobile Apps",
    "hub": "react-native-development"
  },
  {
    "slug": "ai-feature-integration",
    "title": "AI Feature Integration",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "api-backend",
    "title": "API & Backend",
    "hub": "node-backend-development"
  },
  {
    "slug": "react-native-developer",
    "title": "Senior React Native Developer",
    "hub": "react-native-development"
  },
  {
    "slug": "nextjs-developer",
    "title": "Next.js Expert Developer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "react-developer",
    "title": "Senior React Developer",
    "hub": "nextjs-react-development"
  },
  {
    "slug": "node-js-developer",
    "title": "Node.js Backend Engineer",
    "hub": "node-backend-development"
  },
  {
    "slug": "nestjs-developer",
    "title": "NestJS Developer",
    "hub": "node-backend-development"
  },
  {
    "slug": "full-stack-engineer",
    "title": "Senior Full-Stack Engineer",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "ai-engineer",
    "title": "AI Engineer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "llm-engineer",
    "title": "LLM Integration Engineer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "rag-engineer",
    "title": "RAG Engineer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "saas-developer",
    "title": "SaaS Architecture Developer",
    "hub": "full-stack-saas-mvp-development"
  },
  {
    "slug": "hire-react-native-developer",
    "title": "Hire Senior React Native Developer",
    "hub": "react-native-development"
  },
  {
    "slug": "ai-saas-developer",
    "title": "AI SaaS Developer",
    "hub": "ai-llm-rag-development"
  },
  {
    "slug": "remote-full-stack-engineer",
    "title": "Remote Full-Stack Engineer",
    "hub": "hire-senior-software-engineer"
  }
]

export const legacyServiceRedirects: LegacyService[] = [
  ...legacySeoServices,
  ...legacyPortfolioServices,
]

export function hubForLegacySlug(slug: string): string | undefined {
  return legacyServiceRedirects.find((s) => s.slug === slug)?.hub
}
