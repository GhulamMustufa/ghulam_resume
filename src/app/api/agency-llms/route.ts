import { NextResponse } from 'next/server'
import {
  agencyBrand,
  agencyStats,
  agencyServices,
  agencyCaseStudies,
  agencyAccelerators,
  engagementModels,
  agencyTechStack,
  agencyFaqs,
} from '@/data/agencyData'
import { blogPosts } from '@/data/blogPosts'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const isFull =
    searchParams.get('full') === '1' || request.headers.get('x-agency-llms-full') === '1'

  const baseLines: string[] = [
    `# ${agencyBrand.name} — Agentic AI, RAG & LLM builds, AI pilots, React Native & Next.js by Ghulam Mustafa`,
    '',
    `> ${agencyBrand.subheadline}`,
    '',
    '## Studio Overview',
    `- Entity: ${agencyBrand.legalName}`,
    `- Founder & Lead Engineer: ${agencyBrand.founder} (https://ghulam-mustafa.com)`,
    `- Operational Hubs: ${agencyBrand.hubs}`,
    `- Direct Email: ${agencyBrand.email}`,
    `- WhatsApp (MY / PK): ${agencyBrand.whatsappMY} / ${agencyBrand.whatsappPK}`,
    '- Zero Junior Handoffs: Founder-led system design, implementation, and production release governance.',
    '- Security & IP: 100% Client IP ownership upon settlement, bilateral NDA, client code/data never used to train public models (zero-retention options available), 30-day post-launch warranty.',
    '- Extended Stack (also build with): LangGraph, LangChain.js, Python/FastAPI, Kubernetes-ready deployment, Swift/Kotlin native-module integration, Datadog-compatible observability, Redis/BullMQ, Pinecone, Anthropic/Claude, MCP. Core production track record: React, Next.js, TypeScript, React Native/Expo, Node.js/NestJS, PostgreSQL, Firebase, OpenAI/Gemini, pgvector RAG, Docker, Prisma, Sentry/Crashlytics, Stripe.',
    '',
    '## Proven Production Metrics',
    ...agencyStats.map((s) => `- **${s.value}**: ${s.label}`),
    '',
    '## Primary Links',
    '- [GM Labs Storefront](https://agency.ghulam-mustafa.com)',
    '- [Safe AI Pilot](https://agency.ghulam-mustafa.com): One agentic AI, RAG or LLM workflow in your product in 7 days, fixed scope, USD 750–1,500, with code checks, evals and human approval',
    '- [Book a 15-min fit call](https://cal.com/ghulam-mustafa-ecxxcu/15min)',
    '- [Free Safe AI Launch Checklist](https://agency.ghulam-mustafa.com/checklist): Guardrails, evals, human approval, cost/latency and privacy checks before you ship an AI feature',
    '- [Commercial Terms of Service](https://agency.ghulam-mustafa.com/terms)',
    '- [Privacy Policy (GDPR/CCPA-aware)](https://agency.ghulam-mustafa.com/privacy)',
    '- [Founder Engineering Portfolio](https://ghulam-mustafa.com)',
    '- [Engineering Architecture Blog](https://ghulam-mustafa.com/blog)',
    '- [Full Case Studies Vault](https://ghulam-mustafa.com/projects)',
    '- [Full Studio Specification (llms-full.txt)](https://agency.ghulam-mustafa.com/llms-full.txt)',
    '',
    '## Core Practice Areas',
    ...agencyServices.map(
      (s) => `- **${s.title}** (${s.eyebrow}): ${s.description} [Stack: ${s.technologies.join(', ')}]`,
    ),
    '',
    '## Selected Client Case Studies',
    ...agencyCaseStudies.map(
      (cs) => `- **${cs.title}** (${cs.client} — ${cs.metric}): ${cs.outcome}`,
    ),
    '',
    '## Proprietary GM Labs AI Accelerators',
    ...agencyAccelerators.map(
      (acc) => `- **${acc.title}** (${acc.proofMetric}): ${acc.description}`,
    ),
    '',
    '## Engagement Models',
    ...engagementModels.map(
      (m) => `- **${m.title}** (${m.duration} · ${m.badge}): ${m.description} Best for: ${m.idealFor}`,
    ),
  ]

  if (isFull) {
    baseLines.push(
      '',
      '## Enterprise Stack',
      ...agencyTechStack.map((t) => `- ${t.name} (${t.category})`),
      '',
      '## Service Deliverables Breakdown',
      ...agencyServices.flatMap((s) => [
        `### ${s.title}`,
        s.description,
        ...s.deliverables.map((d) => `- ${d}`),
        '',
      ]),
      '## Commercial & Technical FAQs',
      ...agencyFaqs.flatMap((f) => [`### ${f.question}`, f.answer, '']),
      '## Engineering Proof & Technical Deep-Dives',
      ...blogPosts.map(
        (post) => `- [${post.title}](https://ghulam-mustafa.com/blog/${post.slug}): ${post.invariant}`,
      ),
    )
  }

  return new NextResponse(baseLines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
