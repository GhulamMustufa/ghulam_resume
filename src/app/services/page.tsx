import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { serviceHubs } from '@/data/seoServices'

export const metadata: Metadata = {
  title: 'Services — React Native, Next.js, Node, Safe AI',
  description:
    'Senior engineering services by Ghulam Mustafa / GM Labs: React Native development, Next.js & React, Node.js backends, full-stack SaaS MVPs, safe AI/LLM/RAG features, AI automation, fintech architecture. Safe AI Pilot in 7 days.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services — React Native, Next.js, Node, Safe AI | Ghulam Mustafa',
    description:
      'Eight deep service areas, one senior engineer. Start with a fixed-scope pilot: 7 days, USD 750–1,500 for AI workflows.',
    url: 'https://ghulam-mustafa.com/services',
  },
}

export default function ServicesIndexPage() {
  return (
    <div className="pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-main)' }}>
        Services
      </h1>
      <p className="text-lg mb-12 max-w-2xl" style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
        I am Ghulam Mustafa, a senior full-stack and mobile engineer (5+ years, 100K+ users served,
        0-rollback releases) building through GM Labs. Eight deep service areas — pick the one that
        matches your problem, or start with the Safe AI Pilot: one workflow in 7 days, fixed scope,
        USD 750–1,500.
      </p>
      <div className="grid sm:grid-cols-2 gap-6 mb-16">
        {serviceHubs.map((hub) => (
          <Link key={hub.slug} href={`/services/${hub.slug}`} className="surface-card p-6 rounded-2xl block group">
            <div className="flex items-center gap-3 mb-3">
              <hub.icon className="text-[var(--color-accent-blue-text)]" size={24} />
              <h2 className="font-semibold text-lg group-hover:text-[var(--color-accent-blue-text)] transition-colors" style={{ color: 'var(--color-text-main)' }}>
                {hub.title.split(' — ')[0]}
              </h2>
            </div>
            <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
              {hub.description}
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-medium" style={{ color: 'var(--color-accent-blue-text)' }}>
              View service <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
      <section className="surface-card p-8 rounded-2xl text-center">
        <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--color-text-main)' }}>
          Not sure which fits? Book a 15-min fit call.
        </h2>
        <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
          Or grab the free Safe AI Launch Checklist first.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="https://cal.com/ghulam-mustafa-ecxxcu/15min" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors">
            Book a 15-min fit call <ArrowRight size={15} />
          </a>
          <a href="https://agency.ghulam-mustafa.com/checklist" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-[var(--color-border-default)]" style={{ color: 'var(--color-text-main)' }}>
            Free Safe AI Checklist
          </a>
        </div>
      </section>
    </div>
  )
}
