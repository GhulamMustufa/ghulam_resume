'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { track } from '@vercel/analytics/react'
import { ArrowRight, Download, Terminal } from 'lucide-react'
import { GateRail } from '@/components/GateRail'
import { heroStats } from '@/data/portfolioData'
import { fadeInUp, staggerContainer } from '@/lib/motion'

export function HeroSection() {
  return (
    <section className="section-space pt-2" aria-label="Introduction">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="hero-surface px-1 py-3 sm:p-6 lg:p-8"
      >
        {/* Availability badge — IDE style */}
        <motion.div variants={fadeInUp} className="mb-5 flex items-start sm:items-center gap-2">
          <span
            className="inline-flex items-center gap-2 px-2.5 py-1 text-xs font-medium text-left break-words"
            style={{
              background: 'var(--color-accent-green-bg)',
              border: '1px solid var(--color-accent-green-border)',
              borderRadius: '4px',
              color: 'var(--color-accent-green-text)',
              fontFamily: 'ui-monospace, monospace',
              letterSpacing: '0.04em',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full pulse-dot"
              style={{ background: 'var(--color-accent-green-text)' }}
              aria-hidden="true"
            />
            Senior full-stack & mobile · GM Labs founder · Open to senior roles + AI pilots
          </span>
        </motion.div>

        {/* Two-column layout */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-12">
          {/* Text content */}
          <div className="flex-1 min-w-0">
            {/* Main headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-display font-bold"
              style={{ color: 'var(--color-text-main)', letterSpacing: '-0.03em' }}
            >
              AI Engineer.{' '}
              <span style={{ color: 'var(--color-accent-blue-text)' }}>
                I build agents &amp; RAG that don&apos;t break production.
              </span>
            </motion.h1>

            {/* Sub-description */}
            <motion.p
              variants={fadeInUp}
              className="text-body-lg mt-4 max-w-2xl"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Senior full-stack & mobile engineer specialising in LLM integration, agentic workflows and RAG — React, React Native, Next.js and Node.js, 6 years. Lumida Wealth, Udhaar Book (100K+ users), Dastgyr. Now running GM Labs and open to the right senior role.
            </motion.p>

            <div className="mt-6 max-w-2xl"><GateRail /></div>
            {/* CTAs */}
            <motion.div variants={fadeInUp} className="mt-5 flex flex-wrap items-center gap-3 [&>a]:flex-1 sm:[&>a]:flex-none">
              <a
                href="/resume.pdf"
                download="Ghulam_Mustafa_Resume.pdf"
                onClick={() => track('For Employers - Download CV')}
                className="accent-button inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                For employers — CV
                <Download size={15} />
              </a>
              <a
                href="https://agency.ghulam-mustafa.com"
                onClick={() => track('For Founders - GM Labs')}
                className="subtle-button inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                For founders — GM Labs
                <ArrowRight size={15} />
              </a>
              <a
                href="#projects"
                onClick={() => track('Click View Projects')}
                className="subtle-button inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                View Projects
                <ArrowRight size={15} />
              </a>
            </motion.div>
            <motion.p variants={fadeInUp} className="mt-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Founders: start with the{' '}
              <a
                href="https://agency.ghulam-mustafa.com"
                onClick={() => track('Pilot Strip - GM Labs')}
                className="font-semibold underline underline-offset-4"
                style={{ color: 'var(--color-accent-blue-text)' }}
              >
                Safe AI Pilot — 7 days, fixed scope, USD 750–1,500
              </a>{' '}
              via GM Labs, or grab the{' '}
              <a
                href="https://agency.ghulam-mustafa.com/checklist"
                onClick={() => track('Pilot Strip - Checklist')}
                className="font-semibold underline underline-offset-4"
                style={{ color: 'var(--color-accent-blue-text)' }}
              >
                free Safe AI Launch Checklist
              </a>
              .
            </motion.p>
          </div>

          {/* Photo */}
          <motion.div
            variants={fadeInUp}
            className="order-first flex shrink-0 justify-center md:order-last md:justify-end"
          >
            <div
              className="relative h-24 w-24 overflow-hidden sm:h-44 sm:w-44 md:h-52 md:w-44"
              style={{
                borderRadius: 'var(--radius-base, 8px)',
                border: '1px solid var(--color-border-strong)',
              }}
            >
              <Image
                src="/photo.jpg"
                alt="Ghulam Mustafa — Senior Full-Stack, Mobile &amp; AI Engineer"
                fill
                sizes="(max-width: 640px) 144px, 176px"
                className="object-cover object-top"
                priority
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </div>

        {/* Stat Bento cards */}
        <motion.div
          variants={fadeInUp}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10" style={{ borderTop: '2px solid var(--color-text-main)' }}
        >
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="ledger-row"
            >
              <p
                className="text-lg font-bold tabular-nums"
                style={{ color: 'var(--color-text-main)', letterSpacing: '-0.02em' }}
              >
                {stat.value}
              </p>
              <p
                className="mt-1 text-xs leading-relaxed"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* IDE decorative footer bar */}
        <motion.div
          variants={fadeInUp}
          className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 pt-4"
          style={{ borderTop: '1px solid var(--color-border-default)' }}
        >
          <Terminal size={11} className="shrink-0" style={{ color: 'var(--color-text-muted)' }} />
          <span
            className="text-mono leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}
          >
            Core stack · 6 years production · React · React Native · Node.js · AI
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
