'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, BookOpen, Clock, Search, Sparkles } from 'lucide-react'
import type { BlogPillar, BlogPost } from '@/types/blog'

type FilterOption = 'All' | BlogPillar

export function BlogIndexClient({ posts }: { posts: BlogPost[] }) {
  const [pillar, setPillar] = useState<FilterOption>('All')
  const [query, setQuery] = useState('')

  const pillars: FilterOption[] = ['All', 'Autonomous AI', 'Fintech & Security', 'Mobile & Cloud']

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesPillar = pillar === 'All' || post.pillar === pillar
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      return matchesPillar && matchesQuery
    })
  }, [posts, pillar, query])

  return (
    <div className="pt-8 pb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/"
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
          ⬡ ENGINEERING_DEEP_DIVES · {posts.length}_ARTICLES
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: 'var(--color-text-main)' }}>
          Architecture Notes &amp; Production Benchmarks
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          First-hand engineering breakdowns on deterministic AI guardrails, financial ledger invariants, sandboxed code verification, and scaling React Native to 100K+ users.
        </p>

        {/* Controls */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {pillars.map((item) => {
              const active = pillar === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPillar(item)}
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
                  {item}
                </button>
              )
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--color-text-muted)' }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter topics, MCP, Hermes..."
              aria-label="Filter articles"
              className="w-full rounded-md py-1.5 pl-8 pr-3 text-xs outline-none transition-colors"
              style={{
                background: 'var(--color-bg-subtle)',
                border: '1px solid var(--color-border-default)',
                color: 'var(--color-text-main)',
              }}
            />
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div
          className="rounded-2xl p-8 text-center"
          style={{ background: 'var(--color-bg-subtle)', border: '1px solid var(--color-border-default)' }}
        >
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            No articles matched your filter. Try clearing the search query.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="surface-card group relative flex flex-col justify-between p-5 sm:p-6"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="absolute inset-0 z-10 rounded-[inherit]"
                aria-label={`Read article: ${post.title}`}
              />

              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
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
                    {post.pillar.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} />
                      {post.readingTime}
                    </span>
                    <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <h2
                  className="text-base sm:text-lg font-semibold leading-snug mb-2"
                  style={{ color: 'var(--color-text-main)', letterSpacing: '-0.01em' }}
                >
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  {post.subtitle}
                </p>

                <div
                  className="mb-4 rounded-lg px-3 py-2 text-xs font-mono"
                  style={{
                    background: 'var(--color-bg-subtle)',
                    border: '1px solid var(--color-border-default)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <strong style={{ color: 'var(--color-accent-green-text)' }}>Invariant:</strong> {post.invariant}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--color-border-default)]">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[0.66rem] font-mono rounded"
                      style={{
                        background: 'var(--color-bg-subtle)',
                        border: '1px solid var(--color-border-default)',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-[0.68rem] font-mono" style={{ color: 'var(--color-text-muted)' }}>
                  {post.publishedAt}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Agency Conversion Bridge */}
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
            ENGINEERING IN PRODUCTION · GM LABS
          </p>
          <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-main)' }}>
            Need these architectures shipped in a 2-week sprint?
          </h3>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Partner directly with Ghulam Mustafa &amp; GM Labs for deterministic AI pipelines, React Native optimization, and SaaS architecture.
          </p>
        </div>

        <a
          href="https://agency.ghulam-mustafa.com"
          target="_blank"
          rel="noopener noreferrer"
          className="accent-button shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <BookOpen size={15} />
          Visit GM Labs
          <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  )
}
