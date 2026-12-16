'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { track } from '@vercel/analytics/react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { contactActions, socialLinks } from '@/data/portfolioData'
import { fadeInUp } from '@/lib/motion'
import { ContactForm } from '@/components/ui/ContactForm'

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const email = 'hello@ghulam-mustafa.com'

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      track('Copy Email')
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      setCopiedEmail(false)
    }
  }

  /* Intentional dark closing panel in both themes (Ledger & Gate slate,
     not navy-black): deep slate on light, lighter panel + hairline on dark. */
  return (
    <motion.section
      id="contact"
      {...fadeInUp}
      className="cta-dark-section scroll-mt-20 p-6 sm:p-12"
      aria-label="Contact"
    >
      <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-start max-w-5xl mx-auto">
        <div>
          <p
            className="text-mono mb-5 inline-block px-3 py-1.5 text-xs font-semibold uppercase tracking-widest whitespace-normal"
            style={{
              background: 'var(--color-panel-surface)',
              border: '1px solid var(--color-panel-border)',
              borderRadius: '6px',
              color: 'var(--color-panel-muted)',
            }}
          >
            ⬡ CONTACT
          </p>

          <h2
            className="cta-title text-section-title font-bold"
            style={{ letterSpacing: '-0.02em', lineHeight: 1.1 }}
          >
            Let&apos;s build something{' '}
            <span style={{ fontStyle: 'italic' }}>extraordinary</span>{' '}
            together.
          </h2>

          <p className="cta-body text-body-lg mt-4 max-w-xl">
            Available for remote senior roles and high-impact product builds. I work best where performance, reliability, and outcomes are non-negotiable.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {contactActions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target={action.href.startsWith('http') ? '_blank' : undefined}
                rel={action.href.startsWith('http') ? 'noreferrer' : undefined}
                onClick={() => track('Click Contact Action', { action: action.label })}
                className="cta-btn inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 text-sm font-semibold"
              >
                <action.icon size={15} className="shrink-0" />
                {action.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="cta-btn inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 text-sm font-semibold sm:col-span-2"
            >
              {copiedEmail ? <Check size={15} className="shrink-0" /> : <Copy size={15} className="shrink-0" />}
              {copiedEmail ? 'Email Copied' : 'Copy Email'}
            </button>
          </div>

          <div
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 pt-5"
            style={{ borderTop: '1px solid var(--color-panel-border)' }}
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => track('Click Social Link', { platform: social.label })}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-80"
                style={{ color: 'var(--color-panel-muted)' }}
              >
                <social.icon size={14} />
                {social.label}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>

        <div
          className="p-5 sm:p-6"
          style={{
            background: 'var(--color-panel-surface)',
            border: '1px solid var(--color-panel-border)',
            borderRadius: '6px',
          }}
        >
          <ContactForm variant="onDark" />
        </div>
      </div>
    </motion.section>
  )
}
