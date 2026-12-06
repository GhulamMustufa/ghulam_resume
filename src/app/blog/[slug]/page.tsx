import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock, Sparkles, Terminal } from 'lucide-react'
import { blogPosts, getBlogPostBySlug } from '@/data/blogPosts'
import { projects, services } from '@/data/portfolioData'
import { seoServices } from '@/data/seoServices'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return {}
  }

  return {
    title: `${post.title} | Ghulam Mustafa`,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://ghulam-mustafa.com/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ['Ghulam Mustafa'],
      tags: post.tags,
    },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedProject = projects.find((p) => p.slug === post.relatedProjectSlug)
  const relatedService = [...services, ...seoServices].find((s) => s.slug === post.relatedServiceSlug)
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: post.title,
    alternativeHeadline: post.subtitle,
    description: post.description,
    url: `https://ghulam-mustafa.com/blog/${post.slug}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    keywords: post.tags.join(', '),
    author: {
      '@id': 'https://ghulam-mustafa.com/#person',
      '@type': 'Person',
      name: 'Ghulam Mustafa',
      url: 'https://ghulam-mustafa.com',
    },
    publisher: {
      '@id': 'https://agency.ghulam-mustafa.com/#organization',
      '@type': 'Organization',
      name: 'GM Labs',
      url: 'https://agency.ghulam-mustafa.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://ghulam-mustafa.com/blog/${post.slug}`,
    },
  }

  const faqSchema =
    post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null

  return (
    <article className="pt-8 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Back Link */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--color-text-main)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft size={16} />
          All Engineering Articles
        </Link>
        <span className="text-mono text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {post.publishedAt} · {post.readingTime}
        </span>
      </div>

      {/* Header */}
      <header className="mb-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span
            className="text-mono inline-block px-2.5 py-1"
            style={{
              background: 'var(--color-accent-blue-bg)',
              border: '1px solid var(--color-accent-blue-border)',
              borderRadius: '4px',
              color: 'var(--color-accent-blue-text)',
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
            }}
          >
            {post.pillar.toUpperCase()}
          </span>
          <span className="inline-flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
            <Clock size={12} />
            By Ghulam Mustafa
          </span>
        </div>

        <h1
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
          style={{ color: 'var(--color-text-main)', lineHeight: 1.15 }}
        >
          {post.title}
        </h1>
        <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          {post.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-mono rounded-md"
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
      </header>

      {/* Executive TL;DR + Core Invariant (AEO Citation Block) */}
      <section
        aria-label="Executive Summary"
        className="mb-10 rounded-2xl p-5 sm:p-6"
        style={{
          background: 'var(--color-bg-subtle)',
          border: '1px solid var(--color-border-strong)',
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className="text-mono text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--color-accent-green-text)' }}
          >
            Executive TL;DR
          </span>
          <span className="text-mono text-[0.68rem]" style={{ color: 'var(--color-text-muted)' }}>
            KEY TAKEAWAYS
          </span>
        </div>

        <ul className="space-y-2.5 mb-4">
          {post.tldr.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              <CheckCircle2 size={15} className="shrink-0 mt-1" style={{ color: 'var(--color-accent-green-text)' }} />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div
          className="rounded-lg px-3.5 py-2.5 font-mono text-xs"
          style={{
            background: 'var(--color-surface-1)',
            border: '1px solid var(--color-border-default)',
            color: 'var(--color-text-main)',
          }}
        >
          <strong style={{ color: 'var(--color-accent-blue-text)' }}>Architectural Rule:</strong> {post.invariant}
        </div>
      </section>

      {/* Architecture Flow */}
      {post.architectureFlow && (
        <section className="mb-10">
          <h2
            className="text-mono mb-3 font-semibold uppercase"
            style={{ color: 'var(--color-text-muted)', fontSize: '0.72rem', letterSpacing: '0.14em' }}
          >
            {post.architectureFlow.title}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {post.architectureFlow.steps.map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-4"
                style={{
                  background: 'var(--color-bg-subtle)',
                  border: '1px solid var(--color-border-default)',
                }}
              >
                <p className="font-mono text-xs font-bold mb-1.5" style={{ color: 'var(--color-accent-blue-text)' }}>
                  {s.label}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Body Sections */}
      <div className="space-y-10">
        {post.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-main)' }}>
              {section.heading}
            </h2>

            {section.paragraphs.map((p) => (
              <p key={p} className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {p}
              </p>
            ))}

            {section.bullets && (
              <ul className="space-y-2 pl-1">
                {section.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                    <span className="font-mono mt-0.5" style={{ color: 'var(--color-accent-blue-text)' }}>→</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.codeSnippet && (
              <div
                className="overflow-hidden rounded-xl"
                style={{
                  border: '1px solid var(--color-border-default)',
                  background: 'var(--color-surface-1)',
                }}
              >
                <div
                  className="flex items-center justify-between px-4 py-2 text-xs font-mono"
                  style={{
                    background: 'var(--color-bg-subtle)',
                    borderBottom: '1px solid var(--color-border-default)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal size={12} />
                    {section.codeSnippet.title}
                  </span>
                  <span>{section.codeSnippet.lang}</span>
                </div>
                <pre className="overflow-x-auto p-4 text-xs sm:text-sm font-mono leading-relaxed" style={{ color: 'var(--color-text-main)' }}>
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}

        {/* Structured Comparison Table */}
        {post.comparisonTable && (
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-main)' }}>
              {post.comparisonTable.caption}
            </h2>
            <div
              className="overflow-x-auto rounded-xl"
              style={{ border: '1px solid var(--color-border-default)' }}
            >
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr style={{ background: 'var(--color-bg-subtle)', borderBottom: '1px solid var(--color-border-default)' }}>
                    {post.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-mono font-semibold" style={{ color: 'var(--color-text-main)' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {post.comparisonTable.rows.map((row) => (
                    <tr
                      key={row[0]}
                      style={{ borderBottom: '1px solid var(--color-border-default)' }}
                    >
                      {row.map((cell, idx) => (
                        <td
                          key={cell}
                          className="px-4 py-3"
                          style={{
                            color: idx === 0 ? 'var(--color-text-main)' : 'var(--color-text-secondary)',
                            fontWeight: idx === 0 ? 600 : 400,
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Article FAQs (AEO) */}
        {post.faqs.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-[var(--color-border-default)]">
            <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-main)' }}>
              Frequently Asked Technical Questions
            </h2>
            <div className="space-y-3">
              {post.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl p-4 sm:p-5"
                  style={{
                    background: 'var(--color-bg-subtle)',
                    border: '1px solid var(--color-border-default)',
                  }}
                >
                  <h3 className="text-sm sm:text-base font-semibold mb-1.5" style={{ color: 'var(--color-text-main)' }}>
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Related Case Study & Service */}
      {(relatedProject || relatedService) && (
        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          {relatedProject && (
            <Link
              href={`/projects/${relatedProject.slug}`}
              className="surface-card p-5 flex flex-col justify-between group"
            >
              <div>
                <p className="text-mono text-[0.65rem] mb-1" style={{ color: 'var(--color-accent-blue-text)' }}>
                  REFERENCED SYSTEM
                </p>
                <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--color-text-main)' }}>
                  {relatedProject.title}
                </h3>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {relatedProject.metrics.slice(0, 2).join(' · ')}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--color-accent-blue-text)' }}>
                Inspect Case Study <ArrowRight size={12} />
              </span>
            </Link>
          )}

          {relatedService && (
            <Link
              href={`/services/${relatedService.slug}`}
              className="surface-card p-5 flex flex-col justify-between group"
            >
              <div>
                <p className="text-mono text-[0.65rem] mb-1" style={{ color: 'var(--color-accent-green-text)' }}>
                  IMPLEMENTATION SERVICE
                </p>
                <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--color-text-main)' }}>
                  {relatedService.title}
                </h3>
                <p className="text-xs line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
                  {relatedService.description}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--color-accent-green-text)' }}>
                View Service Scope <ArrowRight size={12} />
              </span>
            </Link>
          )}
        </section>
      )}

      {/* GM Labs Commercial CTA */}
      <section
        className="mt-10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{
          background: 'var(--color-bg-subtle)',
          border: '1px solid var(--color-accent-blue-border)',
        }}
      >
        <div>
          <p
            className="text-mono mb-1 flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: 'var(--color-accent-blue-text)' }}
          >
            <Sparkles size={13} />
            GM LABS · ARCHITECTURE &amp; SPRINTS
          </p>
          <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-main)' }}>
            Deploying this architecture in production?
          </h3>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Work directly with <strong>Ghulam Mustafa</strong> via <strong>GM Labs</strong> on fixed-scope 2-week architecture sprints or monthly retainers. 100% IP transfer &amp; 30-day warranty.
          </p>
        </div>

        <a
          href="https://agency.ghulam-mustafa.com/#contact"
          target="_blank"
          rel="noopener noreferrer"
          className="accent-button shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          Start a Sprint
          <ArrowUpRight size={14} />
        </a>
      </section>

      {/* Further Reading */}
      {otherPosts.length > 0 && (
        <section className="mt-10 pt-8 border-t border-[var(--color-border-default)]">
          <p className="text-mono text-xs mb-4" style={{ color: 'var(--color-text-muted)' }}>
            MORE ENGINEERING DEEP-DIVES
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="surface-card p-4 block"
              >
                <span className="text-mono text-[0.62rem]" style={{ color: 'var(--color-accent-blue-text)' }}>
                  {other.pillar.toUpperCase()}
                </span>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--color-text-main)' }}>
                  {other.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
