import type { Metadata } from 'next'
import { projects } from '@/data/portfolioData'
import { ProjectsVaultClient, type SerializedProject } from '@/components/projects/ProjectsVaultClient'
import type { Project } from '@/types/portfolio'

export const metadata: Metadata = {
  title: 'Engineering Case Studies & AI R&D Systems | Ghulam Mustafa',
  description:
    'Complete archive of production case studies, offline-first mobile apps, distributed SaaS backends, and deterministic autonomous AI systems engineered by Ghulam Mustafa.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Engineering Case Studies & AI R&D Systems | Ghulam Mustafa',
    description:
      'Production mobile platforms, high-throughput APIs, and deterministic AI architectures serving 100K+ users.',
    url: 'https://ghulam-mustafa.com/projects',
  },
}

function toPlainString(node: Project['problem'], fallback?: string): string {
  if (typeof node === 'string') return node
  return fallback || ''
}

export default function ProjectsArchivePage() {
  const serialized: SerializedProject[] = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    track: p.track || 'client',
    problemText: toPlainString(p.problem, p.shortProblem),
    solutionText: toPlainString(p.solution, p.shortSolution),
    resultText: toPlainString(p.result, p.shortResult),
    metrics: p.metrics,
    stack: p.stack,
    url: p.url,
    repoUrl: p.repoUrl,
    image: p.image,
    imageDark: p.imageDark,
    imageLight: p.imageLight,
  }))

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Engineering Case Studies & AI R&D Systems',
    url: 'https://ghulam-mustafa.com/projects',
    author: { '@id': 'https://ghulam-mustafa.com/#person' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: projects.length,
      itemListElement: projects.map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `https://ghulam-mustafa.com/projects/${p.slug}`,
        name: p.title,
      })),
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <ProjectsVaultClient items={serialized} />
    </>
  )
}
