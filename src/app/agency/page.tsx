'use client'

import React, { useState } from 'react'
import { GateRail } from '@/components/GateRail'
import Image from 'next/image'
import { 
  ArrowRight, 
  CheckCircle2, 
  Workflow, 
  Smartphone, 
  Server, 
  Gauge, 
  ExternalLink,
  MessageCircle,
  Mail,
  Copy,
  Check,
  ChevronDown
} from 'lucide-react'
import { 
  agencyBrand, 
  agencyStats, 
  agencyServices, 
  agencyCaseStudies, 
  agencyAccelerators,
  engagementModels, 
  agencyProcess,
  agencyTechStack,
  agencyFaqs
} from '@/data/agencyData'

const serviceIcons = {
  'agentic-ai': Workflow,
  'mobile-engineering': Smartphone,
  'cloud-saas': Server,
  'audits-optimization': Gauge,
}

export default function AgencyHomePage() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [selectedProjectType, setSelectedProjectType] = useState('Autonomous AI & Agents')

  const projectTypes = [
    'Autonomous AI & Agents',
    'React Native Mobile App',
    'Full-Stack Cloud SaaS',
    'Latency & Architecture Audit',
  ]

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(agencyBrand.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = agencyBrand.email
      document.body.appendChild(ta); ta.select()
      try { document.execCommand('copy'); setCopiedEmail(true); setTimeout(() => setCopiedEmail(false), 2000) } catch { setCopiedEmail(false) }
      ta.remove()
    }
  }

  // Schema.org ProfessionalService & Organization structured data
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://agency.ghulam-mustafa.com/#organization',
    name: 'GM Labs',
    alternateName: 'GM Labs Technology Consulting',
    url: 'https://agency.ghulam-mustafa.com',
    logo: 'https://agency.ghulam-mustafa.com/logo.png',
    image: 'https://agency.ghulam-mustafa.com/og-image.jpg',
    description: agencyBrand.subheadline,
    founder: {
      '@type': 'Person',
      '@id': 'https://ghulam-mustafa.com/#person',
      name: 'Ghulam Mustafa',
      jobTitle: 'Founder & Lead Engineer',
      url: 'https://ghulam-mustafa.com',
      sameAs: [
        'https://github.com/GhulamMustufa',
        'https://www.linkedin.com/in/ghulam909',
        'https://twitter.com/GhulamMustufa',
      ],
    },
    areaServed: 'Worldwide',
    knowsAbout: [
      'Autonomous AI Systems',
      'React Native Mobile Engineering',
      'Next.js Full-Stack Architecture',
      'High-Throughput Node.js Backends',
      'Latency Audits & Performance Tuning',
    ],
    serviceType: [
      'Autonomous AI Development',
      'Cross-Platform Mobile App Engineering',
      'SaaS Web Application Architecture',
      'Cloud Infrastructure & API Design',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: agencyBrand.email,
      contactType: 'customer support',
      availableLanguage: ['English', 'Urdu'],
    },
  }

  // Schema.org FAQPage structured data for Google / Bing SEO indexing
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: agencyFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <div className="space-y-12 sm:space-y-20 pb-10 sm:pb-24">
      {/* Schema.org Structured Data for Search Engine Crawling */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ─────────────────────────────────────────
          1. HERO SECTION & TECH STACK STRIP
      ───────────────────────────────────────── */}
      <section className="pt-8 sm:pt-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col items-start max-w-4xl">
          {/* Availability Badge */}
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-bg)] max-w-full px-3 py-1.5 text-xs sm:whitespace-nowrap font-mono font-medium text-[var(--color-accent-text)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-cta-bg)] animate-pulse shrink-0" />
            <span className="whitespace-nowrap">SAFE AI PILOT · 7 DAYS · USD 750–1,500</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--color-text-main)] leading-[1.15] sm:leading-[1.1]">
            Ship one safe AI workflow in{' '}
            7 days.
          </h1>

          {/* Subheadline */}
          <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            One AI workflow in your product. Fixed scope, <strong className="text-[var(--color-text-main)]">USD 750–1,500</strong>, guardrails + evals + human approval. Founder-led.
          </p>
          <div className="mt-8 w-full max-w-2xl"><GateRail /></div>

          {/* CTAs */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href="https://cal.com/ghulam-mustafa-ecxxcu/15min"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[var(--color-cta-bg)] px-6 text-sm font-semibold text-[var(--color-cta-text)] hover:bg-[var(--color-cta-bg)] transition-all active:scale-[0.99] sm:hover:scale-[1.02]"
            >
              Book a 15-min fit call
              <ArrowRight size={15} />
            </a>
            <a
              href={`mailto:${agencyBrand.email}?subject=${encodeURIComponent('Safe AI Pilot — 7-day fixed scope')}`}
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-surface-1)] px-6 text-xs sm:text-sm font-semibold text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:border-[var(--color-border)] transition-all text-center"
            >
              <Mail size={15} />
              {agencyBrand.email}
            </a>
          </div>
          <p className="mt-4 text-xs sm:text-sm text-[var(--color-text-muted)]">
            Not ready to talk?{' '}
            <a href="/agency/checklist" className="font-semibold text-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] underline underline-offset-4">
              Get the free Safe AI Launch Checklist
            </a>{' '}
            ·{' '}
            <a href="#case-studies" className="font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)] underline underline-offset-4">
              See client results
            </a>
          </p>
        </div>

        <nav aria-label="Quick links" className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold"><a className="inline-flex min-h-[44px] items-center text-[var(--color-accent-text)]" href="#case-studies">Results</a><a className="inline-flex min-h-[44px] items-center text-[var(--color-accent-text)]" href="#engagement">Pricing</a><a className="inline-flex min-h-[44px] items-center text-[var(--color-accent-text)]" href="#process">Process</a><a className="inline-flex min-h-[44px] items-center text-[var(--color-accent-text)]" href="#faq">FAQ</a></nav>
        {/* Stats Grid */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {agencyStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-md sm:rounded-md border border-[var(--color-border)] bg-white/[0.02] p-3.5 sm:p-5 backdrop-blur-sm"
            >
              <p className="text-xl sm:text-3xl font-extrabold font-mono text-[var(--color-text-main)] tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-xs text-[var(--color-text-muted)] leading-tight sm:leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tech stack: grouped plain list, no chip wall */}
        <div className="mt-10 pt-6 border-t-2 border-[var(--color-text-main)]">
          <div className="grid gap-8 md:grid-cols-2">
            {[
              { label: 'Core production stack', note: 'Production track record', items: agencyTechStack.filter((t) => !t.category.startsWith('Extended Stack')), muted: false },
              { label: 'Also build with', note: 'Extended stack, available for engagements', items: agencyTechStack.filter((t) => t.category.startsWith('Extended Stack')), muted: true },
            ].map((group) => (
              <div key={group.label}>
                <h3 className="font-display text-lg text-[var(--color-text-main)]">{group.label}</h3>
                <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{group.note}</p>
                <ul className="mt-3 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                  {group.items.map((tech) => (
                    <li key={tech.name} className="flex items-baseline justify-between gap-4 py-2.5">
                      <span className={`text-sm ${group.muted ? 'text-[var(--color-text-secondary)]' : 'font-medium text-[var(--color-text-main)]'}`}>{tech.name}</span>
                      <span className="shrink-0 text-right font-mono text-xs text-[var(--color-text-muted)]">{tech.category.replace('Extended Stack · ', '')}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          2. FEATURED CLIENT CASE STUDIES
      ───────────────────────────────────────── */}
      <section id="case-studies" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8 pb-3 border-b border-[var(--color-border)]">
          <div>
            <p className="text-xs sm:text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest mb-1">
              PROVEN PRODUCTION TRACK RECORD
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-main)] tracking-tight">
              Enterprise Systems Led by Our Founder
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] max-w-md">
            Anonymized benchmarks from mission-critical platforms architected by Ghulam Mustafa prior to and alongside GM Labs.{' '}
            <a href="https://ghulam-mustafa.com/projects" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] underline underline-offset-4">
              Full project case studies
            </a>
          </p>
        </div>

        <div className="divide-y divide-[var(--color-border)] border-y-2 border-[var(--color-text-main)]">
          {agencyCaseStudies.map((cs) => (
            <article key={cs.id} className="grid gap-4 py-7 sm:py-8 md:grid-cols-[1fr_220px] md:gap-10">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent-text)]">{cs.category}</p>
                <h3 className="font-display mt-2 text-2xl leading-tight text-[var(--color-text-main)] sm:text-3xl">{cs.title}</h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{cs.client}</p>
                <div className="mt-4 grid gap-4 text-sm leading-relaxed sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">Challenge</p>
                    <p className="mt-1 text-[var(--color-text-secondary)]">{cs.context}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">Outcome &amp; engineering</p>
                    <p className="mt-1 text-[var(--color-text-secondary)]">{cs.outcome}</p>
                  </div>
                </div>
                <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--color-text-muted)]">{cs.technologies.join(' · ')}</p>
              </div>
              <div className="md:border-l md:border-[var(--color-border)] md:pl-8">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">Result</p>
                <p className="mt-2 font-mono text-xl font-bold leading-snug text-[var(--color-accent-text)]">{cs.metric}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────
          2B. PROPRIETARY AI R&D ACCELERATORS
      ───────────────────────────────────────── */}
      <section id="accelerators" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8 pb-3 border-b border-[var(--color-border)]">
          <div>
            <p className="text-xs sm:text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest mb-1">
              PRE-BUILT ENGINEERING IP
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-main)] tracking-tight">
              Proprietary AI R&amp;D Accelerators
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] max-w-md">
            Start on Day 1 with verified guardrails, ledger invariants, and RAG architectures—cutting AI delivery cycles in half.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {agencyAccelerators.map((acc) => (
            <article
              key={acc.id}
              className="rounded-md sm:rounded-md border border-[var(--color-accent-border)] bg-[var(--color-surface-1)] via-white/[0.02] to-transparent p-5 sm:p-6 flex flex-col justify-between hover:border-[var(--color-accent-border)] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[var(--color-cta-bg)]/10 border border-[var(--color-accent-border)] text-[var(--color-accent-text)]">
                    {acc.eyebrow}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--color-text-main)] tracking-tight mb-1.5">
                  {acc.title}
                </h3>
                <p className="text-xs font-mono font-semibold text-[var(--color-accent-text)] mb-3">
                  {acc.proofMetric}
                </p>
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed mb-4">
                  {acc.description}
                </p>

                <div className="space-y-1.5 mb-5">
                  {acc.capabilities.map((cap) => (
                    <div key={cap} className="flex items-start gap-2 text-xs text-[var(--color-text-muted)]">
                      <CheckCircle2 size={12} className="text-[var(--color-accent-text)] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3.5 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
                <a
                  href={acc.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)] inline-flex items-center gap-1 transition-colors"
                >
                  Architecture Spec
                  <ExternalLink size={11} />
                </a>
                <a
                  href="#contact"
                  className="text-xs font-mono font-semibold text-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] inline-flex items-center gap-1 transition-colors"
                >
                  Deploy
                  <ArrowRight size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────
          3. PRACTICE AREAS (SERVICES)
      ───────────────────────────────────────── */}
      <section id="services" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8 pb-3 border-b border-[var(--color-border)]">
          <div>
            <p className="text-xs sm:text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest mb-1">
              OUR CAPABILITIES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-main)] tracking-tight">
              Core Practice Areas
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] max-w-md">
            Full-cycle software engineering from technical architecture to scalable production delivery.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
          {agencyServices.map((service) => {
            const Icon = serviceIcons[service.id as keyof typeof serviceIcons] || Workflow
            return (
              <div
                key={service.id}
                className="rounded-md sm:rounded-md border border-[var(--color-border)] bg-white/[0.02] p-5 sm:p-7 md:p-8 flex flex-col justify-between hover:border-[var(--color-accent-border)] transition-colors"
              >
                <div>
                  <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-md bg-[var(--color-cta-bg)]/10 border border-[var(--color-accent-border)] text-[var(--color-accent-text)] flex items-center justify-center mb-4">
                    <Icon size={18} />
                  </div>
                  <p className="text-xs font-mono font-semibold text-[var(--color-accent-text)] uppercase tracking-wider mb-1">
                    {service.eyebrow}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text-main)] tracking-tight mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 sm:mb-5">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-5">
                    <p className="text-xs font-mono text-[var(--color-text-muted)] uppercase tracking-wider">
                      Key Deliverables
                    </p>
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)]">
                        <CheckCircle2 size={13} className="text-[var(--color-accent-text)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="pt-3.5 border-t border-[var(--color-border)] font-mono text-xs leading-relaxed text-[var(--color-text-muted)]">
                  {service.technologies.join(' · ')}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────
          4. FOUNDER & TECHNICAL LEADERSHIP
      ───────────────────────────────────────── */}
      <section id="founder" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="rounded-md sm:rounded-md border border-[var(--color-border)] bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-5 sm:p-8 md:p-10 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row gap-5 sm:gap-8 items-center sm:items-start">
            <div className="relative h-32 w-32 sm:h-44 sm:w-44 md:h-52 md:w-52 rounded-md sm:rounded-md overflow-hidden border border-[var(--color-border)] shrink-0 shadow-2xl">
              <Image
                src="/photo.jpg"
                alt="Ghulam Mustafa - Founder of GM Labs"
                fill
                sizes="(max-width: 640px) 128px, (max-width: 768px) 176px, 208px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex-1 space-y-3.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-medium bg-[var(--color-cta-bg)]/10 text-[var(--color-accent-text)] border border-[var(--color-accent-border)]">
                FOUNDER-LED ENGINEERING PRACTICE
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[var(--color-text-main)] tracking-tight">
                Architected &amp; Led by Ghulam Mustafa
              </h2>
              <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                With 5+ years shipping high-scale software across fintech, B2B marketplaces, and wealth management platforms, Ghulam leads every GM Labs client engagement from initial system architecture to production launch. No junior handoffs, no bureaucratic overhead.
              </p>

              {/* Open-Source Autonomous Proof Points */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 text-left">
                <a
                  href="https://devfix.ghulam-mustafa.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-1)] p-3 hover:border-[var(--color-accent-border)] transition-colors group"
                >
                  <p className="text-xs font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-accent-text)] flex items-center justify-between">
                    DevFix 🛠️ <ExternalLink size={12} />
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">80% Recovery Rate Benchmark</p>
                </a>

                <a
                  href="https://omnibid.ghulam-mustafa.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-1)] p-3 hover:border-[var(--color-accent-border)] transition-colors group"
                >
                  <p className="text-xs font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-accent-text)] flex items-center justify-between">
                    OmniBid 🧠 <ExternalLink size={12} />
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">96.4% (28 Cases) · 80% (125-Case Eval)</p>
                </a>

                <a
                  href="https://borderless.ghulam-mustafa.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-1)] p-3 hover:border-[var(--color-accent-border)] transition-colors group"
                >
                  <p className="text-xs font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-accent-text)] flex items-center justify-between">
                    Borderless AI 🌍 <ExternalLink size={12} />
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">1,454 Pathways Modeled · Live: 14 Regions</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          5. ENGAGEMENT MODELS
      ───────────────────────────────────────── */}
      <section id="engagement" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8 pb-3 border-b border-[var(--color-border)]">
          <div>
            <p className="text-xs sm:text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest mb-1">
              TRANSPARENT PARTNERSHIP
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-main)] tracking-tight">
              Engagement Models
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] max-w-md">
            Clear scopes, fixed milestones, and dedicated sprint capacity tailored to your growth stage.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
          {engagementModels.map((model) => (
            <div
              key={model.title}
              className="rounded-md sm:rounded-md border border-[var(--color-border)] bg-white/[0.02] p-5 sm:p-7 flex flex-col justify-between hover:border-[var(--color-accent-border)] transition-colors"
            >
              <div>
                <span className="inline-block text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-[var(--color-cta-bg)]/10 border border-[var(--color-accent-border)] text-[var(--color-accent-text)] mb-3 sm:mb-4">
                  {model.badge}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[var(--color-text-main)] tracking-tight">{model.title}</h3>
                <p className="text-xs font-mono text-[var(--color-accent-text)] mt-0.5 mb-2.5">{model.duration}</p>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed mb-3">{model.description}</p>
                <p className="text-xs text-[var(--color-text-muted)] font-mono mb-4">
                  <strong className="text-[var(--color-text-muted)]">Best for:</strong> {model.idealFor}
                </p>

                <div className="space-y-2 pt-3.5 border-t border-[var(--color-border)] mb-5">
                  {model.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)]">
                      <CheckCircle2 size={13} className="text-[var(--color-accent-text)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={model.title === 'Safe AI Pilot' ? 'https://cal.com/ghulam-mustafa-ecxxcu/15min' : `mailto:${agencyBrand.email}?subject=${encodeURIComponent(`Inquiry: ${model.title} via GM Labs`)}`}
                {...(model.title === 'Safe AI Pilot' ? { target: '_blank', rel: 'noreferrer' } : {})}
                aria-label={model.title === 'Safe AI Pilot' ? 'Book a 15-min fit call for the Safe AI Pilot' : `Inquire for ${model.title}`}
                className="flex h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-surface-1)] px-4 text-sm font-semibold text-[var(--color-text-main)] hover:bg-[var(--color-cta-bg)] hover:border-[var(--color-accent-border)] transition-colors"
              >
                {model.title === 'Safe AI Pilot'
                  ? 'Book 15-min call'
                  : model.title === 'MVP Acceleration Sprint'
                    ? 'Inquire — MVP Sprint'
                    : model.title === 'Lead Engineer Retainer'
                      ? 'Inquire — Retainer'
                      : model.title === 'Architecture & AI Advisory'
                        ? 'Inquire — Advisory'
                        : 'Inquire'}
                <ArrowRight size={14} className="shrink-0" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────
          6. HOW WE WORK (PROCESS)
      ───────────────────────────────────────── */}
      <section id="process" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="mb-6 sm:mb-8 pb-3 border-b border-[var(--color-border)]">
          <p className="text-xs sm:text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest mb-1">
            METHODOLOGY
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-main)] tracking-tight">
            Safe AI Pilot: How It Works in 3 Steps
          </h2>
        </div>

        <div className="grid gap-3.5 sm:gap-6 md:grid-cols-3">
          {agencyProcess.map((p) => (
            <div key={p.step} className="rounded-md sm:rounded-md border border-[var(--color-border)] bg-white/[0.02] p-5 sm:p-7">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[var(--color-accent-text)]/40 block mb-2 sm:mb-3">
                {p.step}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[var(--color-text-main)] mb-1.5">{p.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────
          6B. WHO IT'S FOR / NOT FOR + LEAD MAGNET
      ───────────────────────────────────────── */}
      <section id="who-its-for" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="mb-6 sm:mb-8 pb-3 border-b border-[var(--color-border)]">
          <p className="text-xs sm:text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest mb-1">
            HONEST FIT CHECK
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-main)] tracking-tight">
            Who the Safe AI Pilot Is For
          </h2>
        </div>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <div className="rounded-md sm:rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-bg)] p-5 sm:p-7">
            <h3 className="text-base sm:text-lg font-bold text-[var(--color-text-main)] mb-4">This is for you if…</h3>
            <div className="space-y-2.5">
              {[
                'You have a live product or real users and want one AI workflow added safely',
                'You want proof in 7 days before committing to a bigger AI build',
                'You care about guardrails, evals and human approval — not demo magic',
                'You want to work directly with the founder-engineer, no handoffs',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                  <CheckCircle2 size={14} className="text-[var(--color-accent-text)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-md sm:rounded-md border border-[var(--color-border)] bg-white/[0.02] p-5 sm:p-7">
            <h3 className="text-base sm:text-lg font-bold text-[var(--color-text-main)] mb-4">This is not for you if…</h3>
            <div className="space-y-2.5">
              {[
                'You only have an idea — no product, users or data yet',
                'There is no budget for a paid pilot (USD 750–1,500 fixed scope)',
                'You want a full engineering team or a whole product built overnight',
                'You want AI with no human review on high-stakes decisions',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--color-text-muted)]">
                  <span className="text-rose-400 shrink-0 mt-0.5 font-bold" aria-hidden="true">✕</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 rounded-md sm:rounded-md border border-[var(--color-accent-border)] bg-[var(--color-surface-1)] via-white/[0.02] to-transparent p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest mb-1">FREE LEAD MAGNET</p>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text-main)] tracking-tight">Safe AI Launch Checklist</h3>
            <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mt-1 max-w-xl">
              15 practical checks — guardrails, evals, human approval, cost/latency and privacy — before you ship AI to real users. Free, no email required.
            </p>
          </div>
          <a
            href="/agency/checklist"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[var(--color-cta-bg)] px-6 text-sm font-semibold text-[var(--color-cta-text)] hover:bg-[var(--color-cta-bg)] transition-all"
          >
            Get the free checklist
            <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          7. FREQUENTLY ASKED QUESTIONS (FAQ)
      ───────────────────────────────────────── */}
      <section id="faq" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8 pb-3 border-b border-[var(--color-border)]">
          <div>
            <p className="text-xs sm:text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest mb-1">
              QUESTIONS &amp; ANSWERS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-main)] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] max-w-md">
            Direct, transparent answers regarding intellectual property, engineering velocity, AI safety, and sprint engagement models.
          </p>
        </div>

        <div className="space-y-3">
          {agencyFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx
            return (
              <div
                key={faq.question}
                className="rounded-md border border-[var(--color-border)] bg-white/[0.02] overflow-hidden transition-colors hover:border-[var(--color-border)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full min-h-11 text-left p-5 sm:p-6 flex items-start justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1.5 pr-2">
                    <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-text)]">{faq.category}</span>
                    <h3 className="text-sm sm:text-base font-bold text-[var(--color-text-main)] tracking-tight leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`shrink-0 mt-1 h-7 w-7 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-1)] flex items-center justify-center text-[var(--color-text-muted)] transition-transform duration-200 ${isOpen ? 'rotate-180 text-[var(--color-accent-text)] border-[var(--color-accent-border)] bg-[var(--color-cta-bg)]/10' : ''}`}>
                    <ChevronDown size={15} />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed border-t border-[var(--color-border)] mt-1">
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────
          8. CONTACT & INTAKE SECTION
      ───────────────────────────────────────── */}
      <section id="contact" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="rounded-md sm:rounded-md border border-[var(--color-accent-border)] bg-[var(--color-surface-1)] via-white/[0.02] to-transparent p-6 sm:p-10 md:p-12">
          <div className="max-w-3xl mx-auto text-center space-y-3.5 sm:space-y-4">
            <span className="text-xs sm:text-xs font-mono font-bold text-[var(--color-accent-text)] uppercase tracking-widest">
              LET&apos;S COLLABORATE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--color-text-main)] tracking-tight">
              Ready to Engineer Your Next Competitive Advantage?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
              Whether you need to ship a new product from scratch, integrate deterministic AI workflows, or scale an existing codebase, let&apos;s talk technical requirements.
            </p>
            <p className="text-sm sm:text-base font-semibold text-[var(--color-text-main)]">
              Start small: Safe AI Pilot — 7 days, fixed scope, USD 750–1,500.
            </p>

            {/* Interactive Scope Pre-Selection */}
            <div className="pt-3 pb-1">
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted)] mb-2.5">
                Select your primary technical requirement:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {projectTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedProjectType(type)}
                    className={`min-h-[44px] rounded-md px-3 py-2 text-xs font-mono transition-all ${
                      selectedProjectType === type
                        ? 'border border-[var(--color-accent-border)] bg-[var(--color-cta-bg)]/20 text-[var(--color-accent-text)] font-semibold'
                        : 'border border-[var(--color-border)] bg-white/[0.03] text-[var(--color-text-muted)] hover:border-[var(--color-border)] hover:text-[var(--color-text-main)]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 sm:pt-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 w-full">
              <a
                href="https://cal.com/ghulam-mustafa-ecxxcu/15min"
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--color-cta-bg)] px-3 text-sm font-semibold text-[var(--color-cta-text)] hover:bg-[var(--color-cta-bg)] transition-all active:scale-[0.99]"
              >
                Book 15-min call
                <ArrowRight size={15} className="shrink-0" />
              </a>
              <a
                href={`mailto:${agencyBrand.email}?subject=${encodeURIComponent(`Project Inquiry: ${selectedProjectType} via GM Labs`)}`}
                className="flex h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--color-cta-bg)] px-3 text-sm font-semibold text-[var(--color-cta-text)] hover:bg-[var(--color-cta-bg)] transition-all active:scale-[0.99]"
              >
                <Mail size={15} className="shrink-0" />
                <span>Email us</span>
              </a>

              <a
                href={`https://wa.me/60148130908?text=${encodeURIComponent(`Hi Ghulam, I am reaching out via GM Labs regarding: ${selectedProjectType}. Let's discuss technical requirements.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--color-accent-border)] bg-[var(--color-cta-bg)]/10 px-3 text-xs sm:text-sm font-semibold text-[var(--color-accent-text)] hover:bg-[var(--color-cta-bg)]/20 transition-all text-center"
              >
                <MessageCircle size={15} className="shrink-0" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="flex h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-surface-1)] px-3 text-xs sm:text-sm font-semibold text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] transition-all"
              >
                {copiedEmail ? <Check size={15} className="shrink-0 text-[var(--color-accent-text)]" /> : <Copy size={15} className="shrink-0" />}
                <span>{copiedEmail ? 'Copied!' : 'Copy email'}</span>
              </button>
            </div>

            <div className="pt-6 sm:pt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-xs text-[var(--color-text-muted)] font-mono text-center">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[var(--color-accent-text)]" /> 100% IP Transfer
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[var(--color-accent-text)]" /> 30-Day Bug Warranty
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[var(--color-accent-text)]" /> Mutual NDA Protected
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
