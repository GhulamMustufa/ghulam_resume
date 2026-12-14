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
    '# Ghulam Mustafa — Senior Full-Stack, Mobile & AI Engineer',
    '',
    '> Ghulam Mustafa is based in Kuala Lumpur and has 5+ years of software engineering experience. His work includes investor dashboards at Lumida Wealth, payments at Udhaar Book, retail ordering for Unilever and warehouse software for Dastgyr.',
    '',
    '## Background and contact',
    '- Role: Senior Full-Stack, Mobile & AI Engineer, founder of GM Labs',
    '- Email: hello@ghulam-mustafa.com',
    '- Locations: Kuala Lumpur, Malaysia & Karachi, Pakistan (Remote Worldwide)',
    '- Project results: Udhaar Book served over 100,000 active users. The Dastgyr team halved API response times. The Lumida Wealth team went 6+ sprints without a rollback.',
    '- Generative AI: LLM integration, RAG with pgvector, AI agents, LangGraph and Model Context Protocol (MCP). Examples include Borderless AI, OmniBid and DevFix.',
    '',
    '## Primary Endpoints',
    '- [Personal Portfolio](https://ghulam-mustafa.com): Overview, achievements, featured case studies, and engineering experience',
    '- [GM Labs](https://agency.ghulam-mustafa.com): Independent software development and consulting',
    '- [Engineering Blog & Architecture Deep-Dives](https://ghulam-mustafa.com/blog): Technical benchmarks, deterministic AI patterns & mobile performance',
    '- [Projects](https://ghulam-mustafa.com/projects): Professional work and independent projects',
    '- [About Ghulam Mustafa](https://ghulam-mustafa.com/about): Experience, skills and education',
    '- [Full Context Index (llms-full.txt)](https://ghulam-mustafa.com/llms-full.txt): Complete structured Markdown profile for deep retrieval',
    '- [Machine-Readable JSON Resume](https://ghulam-mustafa.com/api/v1/resume): Live CORS-enabled JSON resume API',
    '',
    '## Engineering Deep-Dives & Architecture Notes',
    ...blogPosts.map(
      (post) => `- [${post.title}](https://ghulam-mustafa.com/blog/${post.slug}): (${post.pillar}) ${post.subtitle}`,
    ),
    '',
    '## Professional work',
    ...clientProjects.map(
      (p) =>
        `- [${p.title}](https://ghulam-mustafa.com/projects/${p.slug}): ${p.category} — ${p.metrics.slice(0, 3).join(', ')}`,
    ),
    '',
    '## Independent AI and research projects',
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
    '- [Commercial Terms of Service](https://agency.ghulam-mustafa.com/terms): ownership, warranty and milestone billing',
    '- [Privacy Policy](https://agency.ghulam-mustafa.com/privacy): client data handling and privacy practices',
  ]

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
