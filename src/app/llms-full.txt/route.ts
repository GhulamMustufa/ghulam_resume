import { NextResponse } from 'next/server'
import {
  experiences,
  education,
  projects,
  skillGroups,
  aiFocus,
} from '@/data/portfolioData'
import { seoServices } from '@/data/seoServices'
import { agencyBrand, agencyServices, agencyAccelerators, agencyFaqs } from '@/data/agencyData'
import { blogPosts } from '@/data/blogPosts'
import type { Project } from '@/types/portfolio'

function textOf(primary: Project['problem'], fallback?: string): string {
  if (typeof primary === 'string') return primary
  return fallback || ''
}

export async function GET() {
  const allServices = seoServices // 8 deep hubs (Phase 3); homepage cards link to same hubs

  const lines: string[] = [
    '# Ghulam Mustafa & GM Labs — Complete Knowledge Index',
    '',
    '> Comprehensive, machine-readable technical profile for Ghulam Mustafa (Senior Software Engineer; Founder & Lead Engineer, GM Labs) and GM Labs (boutique software engineering and autonomous AI systems studio).',
    '',
    '## Identity & Contact',
    '- Name: Ghulam Mustafa',
    `- Studio / Agency: ${agencyBrand.name} (https://agency.ghulam-mustafa.com)`,
    '- Personal Site: https://ghulam-mustafa.com',
    `- Direct Email: ${agencyBrand.email}`,
    `- Hubs: ${agencyBrand.hubs}`,
    '- GitHub: https://github.com/GhulamMustufa',
    '- LinkedIn: https://www.linkedin.com/in/ghulam909',
    '- Availability: Currently building through GM Labs · Open to senior full-stack/mobile roles and selective AI pilots',
    '- Previous role: Senior Software Engineer, Lumida Wealth (Aug 2025–Jun 2026)',
    '',
    '## Engineering Experience',
    ...experiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.company} (${exp.period})`,
      `- Mode: ${exp.mode}`,
      `- Summary: ${exp.highlight}`,
      ...exp.outcomes.map((o) => `  - ${o}`),
      '',
    ]),
    '## Production Case Studies & R&D Systems',
    ...projects.flatMap((p) => {
      const problem = textOf(p.problem, p.shortProblem)
      const solution = textOf(p.solution, p.shortSolution)
      const result = textOf(p.result, p.shortResult)
      return [
        `### ${p.title} (${p.category})`,
        `- Case Study URL: https://ghulam-mustafa.com/projects/${p.slug}`,
        ...(p.url ? [`- Live / Source URL: ${p.url}`] : []),
        ...(p.repoUrl ? [`- Repository: ${p.repoUrl}`] : []),
        ...(problem ? [`- Problem: ${problem}`] : []),
        ...(solution ? [`- Solution: ${solution}`] : []),
        ...(result ? [`- Result: ${result}`] : []),
        `- Verified Metrics: ${p.metrics.join(' | ')}`,
        `- Stack: ${p.stack.join(', ')}`,
        '',
      ]
    }),
    '## Core Skills & Architecture Stack',
    ...skillGroups.map((g) => `- **${g.name}:** ${g.items.join(', ')}`),
    '',
    '## AI Direction',
    ...aiFocus.map((item) => `- **${item.title}** (${item.status}): ${item.description}`),
    '',
    '## GM Labs — Commercial Services & Accelerators',
    ...agencyServices.map(
      (s) => `- **${s.title}**: ${s.description} (${s.technologies.join(', ')})`,
    ),
    '',
    '### Proprietary GM Labs AI Accelerators',
    ...agencyAccelerators.map(
      (acc) =>
        `- **${acc.title}** (${acc.proofMetric}): ${acc.description} — Reference: ${acc.referenceUrl}`,
    ),
    '',
    '## Specialized Service Landing Pages',
    ...allServices.map(
      (s) => `- [${s.title}](https://ghulam-mustafa.com/services/${s.slug}): ${s.description}`,
    ),
    '',
    '## Education',
    ...education.map((e) => `- ${e.degree}, ${e.institute} (${e.years})`),
    '',
    '## Frequently Asked Questions (GM Labs)',
    ...agencyFaqs.flatMap((f) => [`### ${f.question}`, f.answer, '']),
    '## Engineering Architecture Blog Posts',
    ...blogPosts.flatMap((post) => [
      `### ${post.title} (${post.pillar})`,
      `- URL: https://ghulam-mustafa.com/blog/${post.slug}`,
      `- Invariant: ${post.invariant}`,
      ...post.tldr.map((t) => `- Key Finding: ${t}`),
      '',
    ]),
  ]

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
