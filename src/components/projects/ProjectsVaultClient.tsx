'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Layers, Sparkles } from 'lucide-react'
import clsx from 'clsx'
import { useTheme } from '@/components/ThemeProvider'
import type { Project } from '@/types/portfolio'

type FilterKey = 'all' | 'client' | 'ai-systems' | 'enterprise-rd'

type SerializedProject = {
  slug: string
  title: string
  category: string
  track: 'client' | 'ai-systems' | 'enterprise-rd'
  problemText: string
  solutionText: string
  resultText: string
  metrics: string[]
  stack: string[]
  url?: string
  repoUrl?: string
  image?: string
  imageDark?: string
  imageLight?: string
}

export function ProjectsVaultClient({ items }: { items: SerializedProject[] }) {
  const [filter, setFilter] = useState<FilterKey>('all')
  const { theme } = useTheme()
  const isDark = theme.includes('dark')

  const counts = {
    all: items.length,
    client: items.filter((p) => p.track === 'client').length,
    'ai-systems': items.filter((p) => p.track === 'ai-systems').length,
    'enterprise-rd': items.filter((p) => p.track === 'enterprise-rd').length,
  }

  const tabs: { key: FilterKey; label: string }[] = [
    { key: 'all', label: `All Systems (${counts.all})` },
    { key: 'client', label: `Enterprise & Client (${counts.client})` },
    { key: 'ai-systems', label: `Autonomous AI (${counts['ai-systems']})` },
    { key: 'enterprise-rd', label: `Ops & GovTech R&D (${counts['enterprise-rd']})` },
  ]

  const visible = filter === 'all' ? items : items.filter((p) => p.track === filter)

  return (
    <div className="pt-8 pb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--color-text-main)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>
      </div>

      <header className="mb-8">
        <p
          className="text-mono mb-2"
          style={{ color: 'var(--color-accent-text)', fontSize: '0.7rem', letterSpacing: '0.16em' }}
        >
          ⬡ ENGINEERING_VAULT · {items.length}_SYSTEMS
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: 'var(--color-text-main)' }}>
          Production Case Studies &amp; AI R&amp;D Systems
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          Complete archive of enterprise mobile platforms, distributed SaaS backends, and deterministic AI architectures engineered for scale, security, and verifiable reliability.
        </p>

        {/* Filter Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = filter === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className="text-mono rounded-md px-3 py-1.5 text-xs font-medium transition-all"
                style={
                  active
                    ? {
                        background: 'var(--color-accent-blue-bg)',
                        border: '1px solid var(--color-accent-blue-border)',
                        color: 'var(--color-accent-blue-text)',
                      }
                    : {
                        background: 'var(--color-bg-subtle)',
                        border: '1px solid var(--color-border-default)',
                        color: 'var(--color-text-muted)',
                      }
                }
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {visible.map((project) => (
          <article
            key={project.slug}
            className="surface-card group relative flex flex-col justify-between p-5"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="absolute inset-0 z-10 rounded-[inherit]"
              aria-label={`View case study for ${project.title}`}
            />

            <div>
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="text-mono inline-block px-2 py-0.5"
                    style={{
                      background: 'var(--color-accent-blue-bg)',
                      border: '1px solid var(--color-accent-blue-border)',
                      borderRadius: '3px',
                      color: 'var(--color-accent-blue-text)',
                      fontSize: '0.6rem',
                      letterSpacing: '0.12em',
                    }}
                  >
                    {project.category.toUpperCase()}
                  </span>
                  <span
                    className="text-mono inline-flex items-center gap-1 px-2 py-0.5"
                    style={{
                      background: 'var(--color-bg-subtle)',
                      border: '1px solid var(--color-border-default)',
                      borderRadius: '3px',
                      color: 'var(--color-text-muted)',
                      fontSize: '0.58rem',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {project.track === 'client' ? 'CLIENT PRODUCTION' : 'R&D ARCHITECTURE'}
                  </span>
                </div>

                <div
                  className="shrink-0 p-1 -m-1 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  <ArrowUpRight size={16} className="transition-colors group-hover:text-[var(--color-text-main)]" />
                </div>
              </div>

              <h2
                className="mb-3 text-base sm:text-lg font-semibold"
                style={{ color: 'var(--color-text-main)', letterSpacing: '-0.01em' }}
              >
                {project.title}
              </h2>

              {(project.image || (isDark && project.imageDark) || (!isDark && project.imageLight)) && (
                <div
                  className="relative mb-4 w-full overflow-hidden aspect-video"
                  style={{
                    borderRadius: '6px',
                    border: '1px solid var(--color-border-default)',
                    background: 'var(--color-bg-subtle)',
                  }}
                >
                  <Image
                    src={(isDark ? project.imageDark : project.imageLight) || project.image || ''}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={clsx('object-cover object-center transition-opacity', isDark && 'opacity-[0.85]')}
                  />
                </div>
              )}

              <div style={{ borderTop: '1px solid var(--color-border-default)', marginBottom: '0.875rem' }} />

              <div className="flex flex-col gap-3 text-xs sm:text-sm">
                {[
                  { label: 'PROBLEM', text: project.problemText },
                  { label: 'SOLUTION', text: project.solutionText },
                  { label: 'RESULT', text: project.resultText },
                ].map(({ label, text }) => (
                  <div key={label}>
                    <p
                      className="text-mono mb-1 font-semibold"
                      style={{
                        color: 'var(--color-text-muted)',
                        fontSize: '0.62rem',
                        letterSpacing: '0.12em',
                      }}
                    >
                      {label}
                    </p>
                    <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.55 }}>{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4">
              {project.metrics.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-block px-2 py-0.5 text-xs font-medium"
                      style={{
                        background: 'var(--color-accent-green-bg)',
                        border: '1px solid var(--color-accent-green-border)',
                        borderRadius: '4px',
                        color: 'var(--color-accent-green-text)',
                      }}
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block px-2 py-0.5 text-xs"
                    style={{
                      background: 'var(--color-bg-subtle)',
                      border: '1px solid var(--color-border-default)',
                      borderRadius: '4px',
                      color: 'var(--color-text-muted)',
                      fontFamily: 'ui-monospace, monospace',
                      fontSize: '0.68rem',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Studio Bridge CTA */}
      <div
        className="mt-12 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{
          background: 'var(--color-bg-subtle)',
          border: '1px solid var(--color-border-default)',
        }}
      >
        <div>
          <p
            className="text-mono mb-1 flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: 'var(--color-accent-blue-text)' }}
          >
            <Sparkles size={13} />
            GM LABS · COMMERCIAL ENGINEERING STUDIO
          </p>
          <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-main)' }}>
            Want these architectures deployed into your product?
          </h3>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Partner directly with Ghulam Mustafa &amp; GM Labs via fixed-scope 2-week architecture sprints or monthly retainers.
          </p>
        </div>

        <a
          href="https://agency.ghulam-mustafa.com"
          target="_blank"
          rel="noopener noreferrer"
          className="accent-button shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Layers size={15} />
          Explore GM Labs
          <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  )
}

export type { SerializedProject, Project }
