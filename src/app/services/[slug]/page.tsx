import { Metadata } from 'next'
import { projects } from '@/data/portfolioData'
import { serviceHubs, variantSectionsFor } from '@/data/seoServices'
import { blogPosts } from '@/data/blogPosts'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'

export function generateStaticParams() {
  return serviceHubs.map((service) => ({ slug: service.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = serviceHubs.find((s) => s.slug === slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Ghulam Mustafa`,
      description: service.description,
      url: `https://ghulam-mustafa.com/services/${service.slug}`,
    },
  }
}

export default async function ServiceHubPage({ params }: Props) {
  const { slug } = await params
  const service = serviceHubs.find((s) => s.slug === slug)
  if (!service) notFound()

  const relatedProjects = service.caseStudySlugs
    ? projects.filter((p) => service.caseStudySlugs?.includes(p.slug))
    : []
  const relatedPosts = service.relatedBlogSlugs
    ? blogPosts.filter((p) => service.relatedBlogSlugs?.includes(p.slug))
    : []
  const variants = variantSectionsFor(service.slug)
  const otherHubs = serviceHubs.filter((s) => s.slug !== service.slug)

  const faqSchema =
    service.faqs && service.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : null

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    url: `https://ghulam-mustafa.com/services/${service.slug}`,
    provider: {
      '@type': 'Person',
      '@id': 'https://ghulam-mustafa.com/#person',
      name: 'Ghulam Mustafa',
      url: 'https://ghulam-mustafa.com',
      worksFor: {
        '@type': 'Organization',
        '@id': 'https://agency.ghulam-mustafa.com/#organization',
        name: 'GM Labs',
        url: 'https://agency.ghulam-mustafa.com',
      },
    },
    serviceType: service.title,
    areaServed: 'Worldwide (remote)',
  }

  return (
    <div className="pt-8 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <div className="mb-8">
        <Link href="/services" className="inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--color-text-main)]" style={{ color: 'var(--color-text-muted)' }}>
          <ArrowLeft size={16} /> All Services
        </Link>
      </div>

      {/* Hero */}
      <div className="surface-card p-8 sm:p-12 rounded-2xl mb-12">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <div className="p-3 rounded-xl bg-[var(--color-bg-subtle)] border border-[var(--color-border-default)] w-fit">
            <service.icon className="text-[var(--color-accent-blue-text)]" size={32} />
          </div>
          {service.metricDrivenHeader && (
            <span className="text-sm font-medium text-[var(--color-accent-green-text)] bg-[var(--color-accent-green-bg)] px-3 py-1.5 rounded-full border border-[var(--color-accent-green-border)] w-fit">
              {service.metricDrivenHeader}
            </span>
          )}
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold mb-6 tracking-tight" style={{ color: 'var(--color-text-main)' }}>
          {service.title}
        </h1>
        {/* Answer-first intro (AEO) */}
        <p className="text-lg sm:text-xl mb-8 max-w-2xl" style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
          {service.intro ?? service.description}
        </p>
        <div className="flex flex-wrap gap-3 mb-8">
          <a href="https://cal.com/ghulam-mustafa-ecxxcu/15min" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors">
            Book a 15-min fit call <ArrowRight size={15} />
          </a>
          <a href="mailto:hello@ghulam-mustafa.com" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-[var(--color-border-default)]" style={{ color: 'var(--color-text-main)' }}>
            hello@ghulam-mustafa.com
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span key={tag} className="inline-block px-3 py-1.5 text-sm font-medium" style={{ background: 'var(--color-bg-subtle)', border: '1px solid var(--color-border-default)', borderRadius: '6px', color: 'var(--color-text-main)' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Proof */}
      {service.proof && service.proof.length > 0 && (
        <section className="mb-16 grid sm:grid-cols-3 gap-4" aria-label="Proof">
          {service.proof.map((p) => (
            <div key={p.label} className="surface-card p-6 rounded-xl text-center">
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--color-text-main)' }}>{p.value}</div>
              <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{p.label}</div>
            </div>
          ))}
        </section>
      )}

      {/* Capabilities */}
      {service.capabilities && service.capabilities.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--color-text-main)' }}>Core Capabilities</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {service.capabilities.map((cap) => (
              <div key={cap} className="flex items-start gap-3 p-4 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]">
                <CheckCircle2 className="text-[var(--color-accent-blue-text)] shrink-0 mt-0.5" size={20} />
                <span style={{ color: 'var(--color-text-secondary)' }}>{cap}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Process */}
      {service.process && service.process.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--color-text-main)' }}>How It Works</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {service.process.map((s, i) => (
              <div key={s.step} className="surface-card p-6 rounded-xl">
                <div className="text-sm font-semibold mb-2" style={{ color: 'var(--color-accent-blue-text)' }}>0{i + 1}</div>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--color-text-main)' }}>{s.step}</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{s.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Keyword-variant sections (legacy pages consolidated here) */}
      {variants.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--color-text-main)' }}>Ways to Work With Me</h2>
          <div className="space-y-8">
            {variants.map((v) => (
              <div key={v.id} id={v.id} className="scroll-mt-24">
                <h2 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-text-main)' }}>{v.heading}</h2>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Case studies */}
      {relatedProjects.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--color-text-main)' }}>Related Case Studies</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {relatedProjects.map((project) => (
              <Link href={`/projects/${project.slug}`} key={project.slug} className="group block">
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4 border border-[var(--color-border-subtle)]">
                  {project.image ? (
                    <Image src={project.image} alt={`${project.title} project screenshot`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                  ) : (
                    <div className="absolute inset-0 bg-[var(--color-bg-subtle)] flex items-center justify-center">
                      <span className="text-[var(--color-text-muted)]">No image</span>
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-lg mb-1 group-hover:text-[var(--color-accent-blue-text)] transition-colors" style={{ color: 'var(--color-text-main)' }}>{project.title}</h3>
                <p className="text-sm line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>{project.shortProblem ?? ''}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related reading + checklist */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--color-text-main)' }}>Related Reading</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {relatedPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="surface-card p-5 rounded-xl block group">
              <h3 className="font-semibold mb-1 group-hover:text-[var(--color-accent-blue-text)] transition-colors" style={{ color: 'var(--color-text-main)' }}>{post.title}</h3>
              <p className="text-sm line-clamp-2" style={{ color: 'var(--color-text-muted)' }}>{post.description}</p>
            </Link>
          ))}
          <a href="https://agency.ghulam-mustafa.com/checklist" className="surface-card p-5 rounded-xl block group">
            <h3 className="font-semibold mb-1 group-hover:text-[var(--color-accent-blue-text)] transition-colors" style={{ color: 'var(--color-text-main)' }}>Free: Safe AI Launch Checklist</h3>
            <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>15 checks for guardrails, evals, human approval, cost and privacy before you ship AI.</p>
          </a>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8" style={{ color: 'var(--color-text-main)' }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="surface-card p-6 rounded-xl">
                <h3 className="font-semibold text-lg mb-2" style={{ color: 'var(--color-text-main)' }}>{faq.question}</h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="surface-card p-8 rounded-2xl mb-16 text-center">
        <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--color-text-main)' }}>Start small: Safe AI Pilot — 7 days, fixed scope, USD 750–1,500</h2>
        <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>One workflow, guardrails and evals included, price agreed before we start.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="https://cal.com/ghulam-mustafa-ecxxcu/15min" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors">
            Book a 15-min fit call <ArrowRight size={15} />
          </a>
          <a href="mailto:hello@ghulam-mustafa.com" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-[var(--color-border-default)]" style={{ color: 'var(--color-text-main)' }}>
            hello@ghulam-mustafa.com
          </a>
        </div>
      </section>

      {/* Other hubs */}
      <section>
        <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-text-main)' }}>Other Services</h2>
        <div className="flex flex-wrap gap-2">
          {otherHubs.map((h) => (
            <Link key={h.slug} href={`/services/${h.slug}`} className="inline-block px-3 py-1.5 text-sm font-medium rounded-md border border-[var(--color-border-default)]" style={{ color: 'var(--color-text-main)', background: 'var(--color-bg-subtle)' }}>
              {h.title.split(' — ')[0]}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
