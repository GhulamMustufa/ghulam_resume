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
  const isFull = searchParams.get('full') === '1'

  const baseLines: string[] = [
    `# ${agencyBrand.name} — Full-Stack, Mobile & Generative AI Development`,
    '',
    `> ${agencyBrand.subheadline}`,
    '',
    '## Studio Overview',
    `- Entity: ${agencyBrand.legalName}`,
    `- Founder & Senior Full-Stack, Mobile and AI Engineer: ${agencyBrand.founder} (https://ghulam-mustafa.com)`,
    `- Locations: ${agencyBrand.hubs}`,
    `- Direct Email: ${agencyBrand.email}`,
    `- WhatsApp (MY / PK): ${agencyBrand.whatsappMY} / ${agencyBrand.whatsappPK}`,
    '- You work directly with Ghulam Mustafa on scope, implementation and release.',
    '- See the terms and privacy policy for ownership, confidentiality, data handling and warranty details.',
    '',
    '## Selected project results',
    ...agencyStats.map((s) => `- **${s.value}**: ${s.label}`),
    '',
    '## Primary Links',
    '- [GM Labs](https://agency.ghulam-mustafa.com)',
    '- [Commercial Terms of Service](https://agency.ghulam-mustafa.com/terms)',
    '- [Privacy Policy (GDPR/CCPA)](https://agency.ghulam-mustafa.com/privacy)',
    '- [Founder Engineering Portfolio](https://ghulam-mustafa.com)',
    '- [Engineering Architecture Blog](https://ghulam-mustafa.com/blog)',
    '- [Project archive](https://ghulam-mustafa.com/projects)',
    '- [Full Studio Specification (llms-full.txt)](https://agency.ghulam-mustafa.com/llms-full.txt)',
    '',
    '## Core Practice Areas',
    ...agencyServices.map(
      (s) => `- **${s.title}** (${s.eyebrow}): ${s.description} [Stack: ${s.technologies.join(', ')}]`,
    ),
    '',
    '## Professional work and team contributions',
    ...agencyCaseStudies.map(
      (cs) => `- **${cs.title}** (${cs.client} — ${cs.metric}): ${cs.outcome}`,
    ),
    '',
    '## Independent AI projects',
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
      '## Tools and technologies',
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
