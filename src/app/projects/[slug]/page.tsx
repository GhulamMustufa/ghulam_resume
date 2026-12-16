import { projects } from '@/data/portfolioData'
import { serviceHubs } from '@/data/seoServices'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink, ArrowLeft } from 'lucide-react'

// Note: Ensure `generateStaticParams` matches the Next.js 13+ App Router API
export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

import { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug)

  if (!project) {
    return {}
  }

  return {
    title: project.title,
    description: project.seoDescription || (typeof project.problem === 'string' ? project.problem : `Case study for ${project.title}`),
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug)

  if (!project) {
    notFound()
  }

  const hubByProject: Record<string, string> = {
    'udhaar-book': 'fintech-saas-architecture',
    'lumida-wealth': 'fintech-saas-architecture',
    dastgyr: 'node-backend-development',
    'borderless-ai': 'ai-llm-rag-development',
    omnibid: 'ai-llm-rag-development',
    devfix: 'ai-automation-agents',
    'agentic-business-os': 'ai-automation-agents',
    'leadiq-ai': 'ai-automation-agents',
    saddar: 'nextjs-react-development',
    'unilever-roll': 'react-native-development',
    townshippulse: 'ai-automation-agents',
    'asean-poc-architect': 'fintech-saas-architecture',
    satolearn: 'full-stack-saas-mvp-development',
  }
  const relatedHub = serviceHubs.find((h) => h.slug === (hubByProject[project.slug] ?? 'hire-senior-software-engineer'))
  const headerDescription =
    project.shortSolution ||
    project.shortResult ||
    (typeof project.problem === 'string' ? project.problem : undefined)

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    applicationCategory: project.category,
    operatingSystem: 'Web, iOS, Android',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    author: {
      '@type': 'Person',
      '@id': 'https://ghulam-mustafa.com/#person',
      name: 'Ghulam Mustafa',
      url: 'https://ghulam-mustafa.com',
    },
  }

  return (
    <div className="pt-2 pb-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <div className="mb-3">
        <Link
          href="/#projects"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft size={15} />
          All projects
        </Link>
      </div>

      <header className="mb-5">
        <span
          className="text-mono inline-block px-2 py-1 mb-3"
          style={{
            background: 'var(--color-accent-blue-bg)',
            border: '1px solid var(--color-accent-blue-border)',
            borderRadius: '4px',
            color: 'var(--color-accent-blue-text)',
            fontSize: '0.75rem',
            letterSpacing: '0.12em',
          }}
        >
          {project.category.toUpperCase()}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2" style={{ color: 'var(--color-text-main)', lineHeight: 1.1 }}>
          {project.title}
        </h1>
        {headerDescription && (
          <p className="max-w-2xl text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            {headerDescription}
          </p>
        )}
        {(project.metrics.length > 0 || project.stack.length > 0) && (
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {project.metrics.length > 0 && (
              <span className="font-semibold" style={{ color: 'var(--color-accent-green-text)' }}>
                {project.metrics.join(' · ')}
              </span>
            )}
            {project.metrics.length > 0 && project.stack.length > 0 && <span aria-hidden="true"> — </span>}
            {project.stack.length > 0 && <span>{project.stack.join(' · ')}</span>}
          </p>
        )}
        {(project.url || project.repoUrl) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {project.url && (
              <a href={project.url} target="_blank" rel="noreferrer" className="btn-primary">
                Visit Project <ExternalLink size={15} />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                View code <ExternalLink size={15} />
              </a>
            )}
            <a href="https://cal.com/ghulam-mustafa-ecxxcu/15min" target="_blank" rel="noreferrer" className="btn-secondary">
              Book a 15-min fit call
            </a>
          </div>
        )}
      </header>

      {(project.image || project.imageLight || project.imageDark) && (
        <div className="relative mb-8 w-full overflow-hidden aspect-video rounded-md border border-[var(--color-border-default)] bg-[var(--color-bg-subtle)]">
          {project.image && (
            <Image
              src={project.image}
              alt={`${project.title} project screenshot`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-center"
              priority
            />
          )}
        </div>
      )}

      <div className="grid gap-8 sm:gap-10 sm:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-7 text-base sm:text-lg">
          <section>
            <h2 className="text-mono mb-3 font-semibold" style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', letterSpacing: '0.12em' }}>
              PROBLEM
            </h2>
            <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{project.problem}</div>
          </section>
          
          <section>
            <h2 className="text-mono mb-3 font-semibold" style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', letterSpacing: '0.12em' }}>
              SOLUTION
            </h2>
            <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{project.solution}</div>
          </section>
          
          <section>
            <h2 className="text-mono mb-3 font-semibold" style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', letterSpacing: '0.12em' }}>
              RESULT
            </h2>
            <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{project.result}</div>
          </section>
        </div>

        <div className="flex flex-col gap-7">
          {project.metrics.length > 0 && (
            <section>
              <h2 className="text-mono mb-4 font-semibold" style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', letterSpacing: '0.12em' }}>
                KEY METRICS
              </h2>
              <div className="flex flex-col gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="px-3 py-2 text-sm font-medium"
                    style={{
                      background: 'var(--color-accent-green-bg)',
                      border: '1px solid var(--color-accent-green-border)',
                      borderRadius: '6px',
                      color: 'var(--color-accent-green-text)',
                    }}
                  >
                    {metric}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-mono mb-4 font-semibold" style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', letterSpacing: '0.12em' }}>
              TECH STACK
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-block px-3 py-1.5 text-xs"
                  style={{
                    background: 'var(--color-bg-subtle)',
                    border: '1px solid var(--color-border-default)',
                    borderRadius: '6px',
                    color: 'var(--color-text-muted)',
                    fontFamily: 'ui-monospace, monospace',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>

      {relatedHub && (
        <section className="mt-10 surface-card p-5 sm:p-7 rounded-md">
          <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--color-text-main)' }}>
            Need something like this built?
          </h2>
          <p className="mb-6" style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
            {relatedHub.description}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={`/services/${relatedHub.slug}`} className="btn-primary btn-wrap w-full sm:w-auto">
              {relatedHub.title.split(' — ')[0]}
            </Link>
            <a href="https://agency.ghulam-mustafa.com/checklist" className="btn-secondary w-full sm:w-auto">
              Free Safe AI Checklist
            </a>
            <a href="https://cal.com/ghulam-mustafa-ecxxcu/15min" target="_blank" rel="noreferrer" className="btn-secondary w-full sm:w-auto">
              Book a 15-min fit call
            </a>
          </div>
        </section>
      )}
    </div>
  )
}
