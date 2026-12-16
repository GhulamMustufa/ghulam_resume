import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { agencyBrand } from '@/data/agencyData'
import { AgencyHeader } from './components/AgencyHeader'

export const metadata: Metadata = {
  metadataBase: new URL('https://agency.ghulam-mustafa.com'),
  title: {
    default: 'GM Labs | High-Performance Software & Autonomous AI Systems',
    template: '%s | GM Labs',
  },
  description:
    'Boutique software engineering and autonomous AI systems studio founded by Ghulam Mustafa. Architecting high-concurrency mobile apps, resilient cloud backends, and deterministic AI pipelines.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'GM Labs | Engineering High-Performance Software & AI Systems',
    description:
      'Built for startups and growth-stage teams: production mobile apps, high-throughput cloud backends, and deterministic AI systems.',
    url: 'https://agency.ghulam-mustafa.com',
    siteName: 'GM Labs',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'GM Labs | High-Performance Software & Autonomous AI Systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GM Labs | Engineering High-Performance Software & AI Systems',
    description:
      'Built for startups and growth-stage teams: production mobile apps, high-throughput cloud backends, and deterministic AI systems.',
    images: ['/og-image.jpg'],
  },
}

export default function AgencyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] text-[var(--color-text-main)]  font-sans antialiased">
      {/* Subtle Ambient Glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at 50% 0%, rgba(14,124,91,0.08) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Agency Navigation Header */}
      <AgencyHeader />

      {/* Main Content */}
      <main className="relative z-10">
        {children}
      </main>

      {/* Agency Footer */}
      <footer className="relative z-10 border-t border-[var(--color-border)] bg-[var(--color-surface-3)] pt-10 sm:pt-14 pb-8 sm:pb-12 text-[var(--color-text-muted)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 pb-8 sm:pb-10 border-b border-[var(--color-border)]">
            {/* Col 1: Brand & Positioning */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-cta-bg)]/10 border border-[var(--color-accent-border)] text-[var(--color-accent-text)] font-mono font-bold text-xs">
                  GM
                </span>
                <span className="font-mono text-base font-bold text-[var(--color-text-main)] tracking-wider">
                  GM LABS
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--color-text-muted)] mt-1">
                Boutique engineering practice specializing in high-throughput cloud platforms, mission-critical mobile apps, and deterministic autonomous AI systems.
              </p>
              <p className="text-xs text-[var(--color-text-muted)] font-mono">
                Founded &amp; Led by Ghulam Mustafa
              </p>
            </div>

            {/* Col 2: Practice Areas */}
            <div>
              <p className="font-mono text-xs font-bold text-[var(--color-text-main)] uppercase tracking-wider mb-3">
                Practice Areas
              </p>
              <ul className="space-y-2 text-xs">
                <li><Link href="/agency#services" className="hover:text-[var(--color-accent-text)] transition-colors">Autonomous AI &amp; Agents</Link></li>
                <li><Link href="/agency#services" className="hover:text-[var(--color-accent-text)] transition-colors">React Native Mobile Engineering</Link></li>
                <li><Link href="/agency#services" className="hover:text-[var(--color-accent-text)] transition-colors">Full-Stack SaaS &amp; Cloud</Link></li>
                <li><Link href="/agency#services" className="hover:text-[var(--color-accent-text)] transition-colors">Architecture &amp; Latency Audits</Link></li>
              </ul>
            </div>

            {/* Col 3: Legal & Compliance */}
            <div>
              <p className="font-mono text-xs font-bold text-[var(--color-text-main)] uppercase tracking-wider mb-3">
                Commercial &amp; Legal
              </p>
              <ul className="space-y-2 text-xs">
                <li><Link href="/agency/checklist" className="hover:text-[var(--color-accent-text)] transition-colors">Free Safe AI Launch Checklist</Link></li>
                <li><Link href="/agency/terms" className="hover:text-[var(--color-accent-text)] transition-colors">Commercial Terms of Service</Link></li>
                <li><Link href="/agency/privacy" className="hover:text-[var(--color-accent-text)] transition-colors">Privacy Policy (GDPR/CCPA)</Link></li>
                <li><a href="https://ghulam-mustafa.com/blog" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-1">Engineering Blog <ArrowUpRight size={11} /></a></li>
                <li><a href="https://ghulam-mustafa.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-1">Founder Portfolio <ArrowUpRight size={11} /></a></li>
                <li><a href="https://github.com/GhulamMustufa" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-1">Open Source Repos <ArrowUpRight size={11} /></a></li>
              </ul>
            </div>

            {/* Col 4: Contact & Channels */}
            <div>
              <p className="font-mono text-xs font-bold text-[var(--color-text-main)] uppercase tracking-wider mb-3">
                Direct Channels
              </p>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a href={`mailto:${agencyBrand.email}`} className="hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-2">
                    <Mail size={13} className="text-[var(--color-accent-text)]" />
                    <span>{agencyBrand.email}</span>
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/60148130908" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-2">
                    <MessageCircle size={13} className="text-[var(--color-accent-text)]" />
                    <span>WhatsApp (MY): +60 14-813 0908</span>
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/923087015957" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-2">
                    <MessageCircle size={13} className="text-[var(--color-accent-text)]" />
                    <span>WhatsApp (PK): +92 308-701 5957</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
            <p>© {new Date().getFullYear()} GM Labs. All rights reserved.</p>
            <p className="font-mono text-[0.7rem] text-[var(--color-text-muted)]">
              Operational Hubs: Karachi, PK · Kuala Lumpur, MY · Remote-First
            </p>
          </div>
        </div>
      </footer>
      <div className="h-20 md:hidden" aria-hidden="true" />
      <div className="sticky-cta md:hidden"><a href="https://cal.com/ghulam-mustafa-ecxxcu/15min" target="_blank" rel="noreferrer" className="btn-primary w-full">Book a 15-min fit call</a></div>
    </div>
  )
}
