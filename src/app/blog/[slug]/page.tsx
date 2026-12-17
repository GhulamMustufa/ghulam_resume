import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Clock, Workflow, Terminal } from 'lucide-react'
import { blogPosts, getBlogPostBySlug } from '@/data/blogPosts'
import { projects } from '@/data/portfolioData'
import { serviceHubs } from '@/data/seoServices'
import { hubForLegacySlug } from '@/data/legacyServiceRedirects'
import type { BlogPost } from '@/types/blog'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

type Props = {
  params: Promise<{ slug: string }>
}

function countPostWords(post: BlogPost): number {
  const parts: string[] = [
    post.title,
    post.subtitle,
    post.invariant,
    ...post.tldr,
    ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets || [])]),
    ...post.faqs.flatMap((f) => [f.question, f.answer]),
  ]
  return parts.join(' ').trim().split(/\s+/).filter(Boolean).length
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return {}
  }

  return {
    title: post.title,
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
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${post.title} — Ghulam Mustafa`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: ['/opengraph-image'],
    },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedProject = post.relatedProjectSlug
    ? projects.find((p) => p.slug === post.relatedProjectSlug)
    : undefined
  const relatedHubSlug = post.relatedServiceSlug
    ? (serviceHubs.some((h) => h.slug === post.relatedServiceSlug)
        ? post.relatedServiceSlug
        : hubForLegacySlug(post.relatedServiceSlug))
    : undefined
  const relatedService = serviceHubs.find((s) => s.slug === relatedHubSlug)
  const curatedSlugs = post.relatedPostSlugs || []
  const relatedPosts = curatedSlugs
    .map((s) => getBlogPostBySlug(s))
    .filter((p): p is BlogPost => Boolean(p && p.slug !== post.slug))
  const fallbackPosts =
    relatedPosts.length >= 2
      ? relatedPosts.slice(0, 2)
      : [
          ...relatedPosts,
          ...blogPosts.filter((p) => p.slug !== post.slug && !curatedSlugs.includes(p.slug)),
        ].slice(0, 2)

  const articleUrl = `https://ghulam-mustafa.com/blog/${post.slug}`
  const wordCount = countPostWords(post)

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    headline: post.title,
    alternativeHeadline: post.subtitle,
    description: post.description,
    url: articleUrl,
    image: 'https://ghulam-mustafa.com/opengraph-image',
    datePublished: `${post.publishedAt}T00:00:00+08:00`,
    dateModified: `${post.updatedAt}T00:00:00+08:00`,
    articleSection: post.pillar,
    inLanguage: 'en',
    wordCount,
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
      '@id': articleUrl,
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://ghulam-mustafa.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://ghulam-mustafa.com/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs" style={{ color: 'var(--color-text-muted)' }}>
        <Link href="/" className="hover:text-[var(--color-text-main)] transition-colors">
          Home
        </Link>
        <ChevronRight size={12} aria-hidden="true" />
        <Link href="/blog" className="hover:text-[var(--color-text-main)] transition-colors">
          Blog
        </Link>
        <ChevronRight size={12} aria-hidden="true" />
        <span className="truncate max-w-[260px] sm:max-w-md" style={{ color: 'var(--color-text-secondary)' }}>
          {post.title}
        </span>
      </nav>

      {/* Back Link & Meta */}
      <div className="mb-6 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--color-text-main)]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All Engineering Articles
        </Link>
        <time dateTime={post.publishedAt} className="text-mono text-xs" style={{ color: 'var(--color-text-muted)' }}>
          Published {post.publishedAt} · Updated {post.updatedAt} · {post.readingTime}
        </time>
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
            <Clock size={12} aria-hidden="true" />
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

      {/* Short answer (AEO) + contents */}
      <p className="mb-6 text-base sm:text-lg leading-relaxed" style={{ color: 'var(--color-text-main)' }}>
        <strong>Short answer:</strong> {post.tldr[0]}
      </p>
      <nav aria-label="Contents" className="mb-10 border-y py-4" style={{ borderColor: 'var(--color-border-default)' }}>
        <p className="text-mono mb-2 text-xs uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Contents</p>
        <ol className="space-y-1.5">
          {post.sections.map((section, i) => (
            <li key={section.id} className="text-sm">
              <a href={`#${section.id}`} className="flex min-h-[44px] items-center hover:underline" style={{ color: 'var(--color-text-secondary)' }}>
                <span className="font-mono mr-2" style={{ color: 'var(--color-accent-green-text)' }}>{String(i + 1).padStart(2, '0')}</span>
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Executive TL;DR + Core Invariant (AEO Citation Block) */}
      <section
        aria-labelledby="executive-tldr-heading"
        className="mb-10 rounded-md p-5 sm:p-6"
        style={{
          background: 'var(--color-bg-subtle)',
          border: '1px solid var(--color-border-strong)',
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2
            id="executive-tldr-heading"
            className="text-mono text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--color-accent-green-text)' }}
          >
            Executive TL;DR
          </h2>
          <span className="text-mono text-xs" style={{ color: 'var(--color-text-muted)' }}>
            KEY TAKEAWAYS
          </span>
        </div>

        <ul className="space-y-2.5 mb-4">
          {post.tldr.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              <CheckCircle2 size={15} className="shrink-0 mt-1" style={{ color: 'var(--color-accent-green-text)' }} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div
          className="rounded-md px-3.5 py-2.5 font-mono text-xs"
          style={{
            background: 'var(--color-surface-1)',
            border: '1px solid var(--color-border-default)',
            color: 'var(--color-text-main)',
          }}
        >
          <strong style={{ color: 'var(--color-accent-blue-text)' }}>Core Rule:</strong> {post.invariant}
        </div>
      </section>

      {/* Architecture Flow */}
      {post.architectureFlow && (
        <section className="mb-10" aria-labelledby="architecture-flow-heading">
          <h2
            id="architecture-flow-heading"
            className="text-mono mb-3 font-semibold uppercase"
            style={{ color: 'var(--color-text-muted)', fontSize: '0.72rem', letterSpacing: '0.14em' }}
          >
            {post.architectureFlow.title}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {post.architectureFlow.steps.map((s) => (
              <div
                key={s.label}
                className="rounded-md p-4"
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
                    <span className="font-mono mt-0.5" style={{ color: 'var(--color-accent-blue-text)' }} aria-hidden="true">→</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.links && (
              <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                {section.links.map((link) =>
                  link.href.startsWith('http') ? (
                    <a
                      key={link.href}
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center gap-1 underline underline-offset-4"
                      style={{ color: 'var(--color-accent-green-text)' }}
                    >
                      {link.label} <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center gap-1 underline underline-offset-4"
                      style={{ color: 'var(--color-accent-green-text)' }}
                    >
                      {link.label} <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  ),
                )}
              </p>
            )}

            {section.codeSnippet && (
              <div
                className="overflow-hidden rounded-md"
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
                    <Terminal size={12} aria-hidden="true" />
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
              className="overflow-x-auto rounded-md"
              style={{ border: '1px solid var(--color-border-default)' }}
            >
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr style={{ background: 'var(--color-bg-subtle)', borderBottom: '1px solid var(--color-border-default)' }}>
                    {post.comparisonTable.headers.map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-mono font-semibold" style={{ color: 'var(--color-text-main)' }}>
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
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {post.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-md p-4 sm:p-5"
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
        <section className="mt-10" aria-labelledby="related-resources-heading">
          <h2 id="related-resources-heading" className="text-mono text-xs mb-3 uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
            Related System &amp; Service
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {relatedProject && (
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="surface-card p-5 flex flex-col justify-between group"
              >
                <div>
                  <p className="text-mono text-xs mb-1" style={{ color: 'var(--color-accent-blue-text)' }}>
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
                  Inspect Case Study <ArrowRight size={12} aria-hidden="true" />
                </span>
              </Link>
            )}

            {relatedService && (
              <Link
                href={`/services/${relatedService.slug}`}
                className="surface-card p-5 flex flex-col justify-between group"
              >
                <div>
                  <p className="text-mono text-xs mb-1" style={{ color: 'var(--color-accent-green-text)' }}>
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
                  View Service Scope <ArrowRight size={12} aria-hidden="true" />
                </span>
              </Link>
            )}

            <a
              href="https://agency.ghulam-mustafa.com/checklist"
              className="surface-card p-5 flex flex-col justify-between group"
            >
              <div>
                <p className="text-mono text-xs mb-1" style={{ color: 'var(--color-accent-green-text)' }}>
                  FREE CHECKLIST
                </p>
                <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--color-text-main)' }}>
                  Safe AI Launch Checklist
                </h3>
                <p className="text-xs line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>
                  15 checks for guardrails, evals, human approval, cost and privacy before you ship AI.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--color-accent-green-text)' }}>
                Get the checklist <ArrowRight size={12} aria-hidden="true" />
              </span>
            </a>
          </div>
        </section>
      )}

      {/* GM Labs Commercial CTA */}
      <section
        aria-labelledby="gm-labs-cta-heading"
        className="mt-10 rounded-md p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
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
            <Workflow size={13} aria-hidden="true" />
            GM LABS · SAFE AI PILOT
          </p>
          <h2 id="gm-labs-cta-heading" className="text-lg font-bold" style={{ color: 'var(--color-text-main)' }}>
            Want this built in your product?
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Work directly with <strong>Ghulam Mustafa</strong> at <strong>GM Labs</strong>: one safe AI workflow in 7 days, fixed scope, USD 750–1,500, with guardrails, evals and human approval built in.
          </p>
        </div>

        <a
          href="https://cal.com/ghulam-mustafa-ecxxcu/15min"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary shrink-0 w-full sm:w-auto"
        >
          Book 15-min call
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </section>

      {/* Author */}
      <section aria-label="About the author" className="mt-10 flex gap-4 border-y py-6" style={{ borderColor: 'var(--color-border-default)' }}>
        <Image src="/photo.jpg" alt="Ghulam Mustafa" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-md object-cover" />
        <div>
          <p className="font-display text-lg font-semibold" style={{ color: 'var(--color-text-main)' }}>Ghulam Mustafa</p>
          <p className="text-sm" style={{ color: 'var(--color-accent-green-text)' }}>AI Engineer · Senior Full-Stack &amp; Mobile Engineer · Kuala Lumpur</p>
          <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            I build AI agents, RAG and LLM features on React, Next.js, React Native and Node.js — AI suggests, code checks, human approves. Previously Lumida Wealth and Udhaar Book (100K+ users).
          </p>
        </div>
      </section>

      {/* Further Reading (Curated Cross-Links) */}
      {fallbackPosts.length > 0 && (
        <section className="mt-10 pt-8 border-t border-[var(--color-border-default)]" aria-labelledby="further-reading-heading">
          <h2 id="further-reading-heading" className="text-mono text-xs mb-4 uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
            Related Engineering Articles
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {fallbackPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="surface-card p-4 block"
              >
                <span className="text-mono text-xs" style={{ color: 'var(--color-accent-blue-text)' }}>
                  {other.pillar.toUpperCase()}
                </span>
                <h3 className="mt-1 text-sm font-semibold" style={{ color: 'var(--color-text-main)' }}>
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
