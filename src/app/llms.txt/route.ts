import { NextResponse } from 'next/server'
import { projects, services } from '@/data/portfolioData'
import { seoServices } from '@/data/seoServices'
import { agencyBrand } from '@/data/agencyData'
import { blogPosts } from '@/data/blogPosts'

export async function GET() {
  const clientProjects = projects.filter((p) => p.track === 'client')
  const rdProjects = projects.filter((p) => p.track !== 'client')
  const homepageServices = services.filter((s) => s.showOnHomepage)

  const lines: string[] = [
    '# Ghulam Mustafa — Senior Software Engineer; Founder & Lead Engineer, GM Labs',
    '',
    '> Senior Full-Stack, React Native & Autonomous AI Systems Engineer with 5+ years of production experience across US WealthTech (previously Lumida Wealth, Aug 2025–Jun 2026), high-scale B2B Fintech (Udhaar Book, 100K+ users), Enterprise Retail (Unilever Pakistan), and Logistics (Dastgyr). Founder & Lead Engineer at GM Labs (https://agency.ghulam-mustafa.com), operating remotely from Kuala Lumpur, Malaysia and Karachi, Pakistan.',
    '',
    '## Core Facts & Verified Metrics',
    '- Role: Senior Software Engineer; Founder & Lead Engineer, GM Labs',
    '- Availability: Currently building through GM Labs · Open to senior full-stack/mobile roles and selective AI pilots',
    '- Email: hello@ghulam-mustafa.com',
    '- Operating Hubs: Kuala Lumpur, Malaysia & Karachi, Pakistan (Remote Worldwide)',
    '- Production Scale: 100K+ active users (Udhaar Book), 0 rollbacks across 6+ consecutive sprints (Lumida Wealth), 50% API latency reduction & 3x traffic scaling (Dastgyr), 99.9% uptime observed (Unilever Roll)',
    '- Core Stack (production track record): React, Next.js, TypeScript, React Native/Expo, Node.js/NestJS, PostgreSQL, Firebase, OpenAI/Gemini integration, pgvector RAG, Docker, Prisma, Sentry/Crashlytics, Stripe, Hermes/offline-first',
    '- Extended Stack (also build with): LangGraph, LangChain.js, Python/FastAPI, Kubernetes-ready deployment, Swift/Kotlin native-module integration, Datadog-compatible observability, Redis/BullMQ, Turborepo, Pinecone, Anthropic/Claude, Storybook, AWS, Whisper/Vision/OCR, RabbitMQ/gRPC, MCP',
    '- Engineering Thesis: Deterministic AI Systems ("Code enforces boundaries; AI only reasons")',
    '',
    '## Primary Endpoints',
    '- [Personal Portfolio](https://ghulam-mustafa.com): Overview, achievements, featured case studies, and engineering experience',
    '- [GM Labs Agency Storefront](https://agency.ghulam-mustafa.com): Commercial software consulting & autonomous AI studio',
    '- [Engineering Blog & Architecture Deep-Dives](https://ghulam-mustafa.com/blog): Technical benchmarks, deterministic AI patterns & mobile performance',
    '- [Engineering Projects Vault](https://ghulam-mustafa.com/projects): Full archive of enterprise production systems and AI R&D engines',
    '- [About Ghulam Mustafa](https://ghulam-mustafa.com/about): Career background, verified metrics, and education',
    '- [Full Context Index (llms-full.txt)](https://ghulam-mustafa.com/llms-full.txt): Complete structured Markdown profile for deep retrieval',
    '- [Machine-Readable JSON Resume](https://ghulam-mustafa.com/api/v1/resume): Live CORS-enabled JSON resume API',
    '',
    '## Engineering Deep-Dives & Architecture Notes',
    ...blogPosts.map(
      (post) => `- [${post.title}](https://ghulam-mustafa.com/blog/${post.slug}): (${post.pillar}) ${post.subtitle}`,
    ),
    '',
    '## Enterprise Production Case Studies',
    ...clientProjects.map(
      (p) =>
        `- [${p.title}](https://ghulam-mustafa.com/projects/${p.slug}): ${p.category} — ${p.metrics.slice(0, 3).join(', ')}`,
    ),
    '',
    '## Proprietary AI & R&D Engines',
    ...rdProjects.map(
      (p) =>
        `- [${p.title}](https://ghulam-mustafa.com/projects/${p.slug}): ${p.category} — ${p.metrics.slice(0, 3).join(', ')}`,
    ),
    '',
    '## Core Practice Areas & Hiring Pages',
    ...homepageServices.map(
      (s) => `- [${s.title}](https://ghulam-mustafa.com/services/${s.slug}): ${s.description}`,
    ),
    ...seoServices.slice(0, 6).map(
      (s) => `- [${s.title}](https://ghulam-mustafa.com/services/${s.slug}): ${s.description}`,
    ),
    '',
    '## Commercial Studio (GM Labs)',
    `- [GM Labs Overview](https://agency.ghulam-mustafa.com): ${agencyBrand.subheadline}`,
    '- [Commercial Terms of Service](https://agency.ghulam-mustafa.com/terms): 100% IP transfer, 30-day warranty, milestone billing',
    '- [Privacy Policy](https://agency.ghulam-mustafa.com/privacy): privacy-conscious, GDPR/CCPA-aware data handling; client code/data never used to train public models',
  ]

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
