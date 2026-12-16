'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X, Shield, ExternalLink, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/components/ThemeProvider'

export function AgencyHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-header-border)] bg-[var(--color-header-bg)] shadow-[0_8px_24px_rgba(16,20,24,0.10)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--color-cta-bg)]/10 border border-[var(--color-accent-border)] text-[var(--color-accent-text)] font-mono font-bold text-xs group-hover:border-[var(--color-accent-border)] transition-colors">
            GM
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-base font-bold tracking-wider text-[var(--color-text-main)]">
              GM LABS
            </span>
            <span className="text-xs font-mono tracking-widest text-[var(--color-accent-text)]/90 -mt-0.5 uppercase">
              AI &amp; SYSTEMS STUDIO
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[var(--color-text-muted)]">
          <Link href="/agency#services" className="hover:text-[var(--color-text-main)] transition-colors">Practice Areas</Link>
          <Link href="/agency#case-studies" className="hover:text-[var(--color-text-main)] transition-colors">Client Work</Link>
          <Link href="/agency#accelerators" className="hover:text-[var(--color-text-main)] transition-colors">AI R&amp;D</Link>
          <Link href="/agency#engagement" className="hover:text-[var(--color-text-main)] transition-colors">Engagement Models</Link>
          <Link href="/agency#process" className="hover:text-[var(--color-text-main)] transition-colors">Process</Link>
          <Link href="/agency#founder" className="hover:text-[var(--color-text-main)] transition-colors">Founder</Link>
          <Link href="/agency#faq" className="hover:text-[var(--color-text-main)] transition-colors">FAQ</Link>
          <Link href="/agency/terms" className="hover:text-[var(--color-text-main)] transition-colors">Terms</Link>
        </nav>

        {/* Desktop Action & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/agency#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[var(--color-cta-bg)] px-4 min-h-[44px] text-sm font-semibold text-[var(--color-cta-text)] shadow-sm hover:bg-[var(--color-cta-bg)] transition-all hover:scale-[1.02]"
          >
            Start a Project
            <ArrowUpRight size={14} />
          </Link>

          <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-main)]" aria-label="Toggle theme">{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</button>
          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-1)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-bg-hover)] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[68px] bottom-0 z-50 bg-[var(--color-page-bg)] backdrop-blur-xl border-t border-[var(--color-border)] px-5 py-6 flex flex-col justify-between overflow-y-auto md:hidden">
          <nav className="space-y-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] font-bold px-2">
              Navigation
            </p>
            <div className="flex flex-col space-y-1">
              <Link
                href="/agency#services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] flex items-center rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors"
              >
                Practice Areas
              </Link>
              <Link
                href="/agency#case-studies"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] flex items-center rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors"
              >
                Client Work &amp; Case Studies
              </Link>
              <Link
                href="/agency#accelerators"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] flex items-center rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors"
              >
                Proprietary AI Accelerators
              </Link>
              <Link
                href="/agency#engagement"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] flex items-center rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors"
              >
                Engagement Models &amp; Pricing
              </Link>
              <Link
                href="/agency#process"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] flex items-center rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors"
              >
                Delivery Process
              </Link>
              <Link
                href="/agency#founder"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] flex items-center rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors"
              >
                Founder (Ghulam Mustafa)
              </Link>
              <Link
                href="/agency#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] flex items-center rounded-md text-sm font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors"
              >
                Frequently Asked Questions (FAQ)
              </Link>
            </div>

            <div className="pt-3 border-t border-[var(--color-border)] flex flex-col space-y-1">
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--color-text-muted)] font-bold px-2 mb-1">
                Legal &amp; Portfolio
              </p>
              <Link
                href="/terms"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] rounded-md text-xs font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors flex items-center justify-between"
              >
                <span>Terms of Service</span>
                <Shield size={13} className="text-[var(--color-accent-text)]" />
              </Link>
              <Link
                href="/privacy"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[44px] rounded-md text-xs font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors flex items-center justify-between"
              >
                <span>Privacy Policy</span>
                <Shield size={13} className="text-[var(--color-accent-text)]" />
              </Link>
              <a
                href="https://ghulam-mustafa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-3 min-h-[44px] rounded-md text-xs font-medium text-[var(--color-accent-text)] hover:bg-[var(--color-cta-bg)]/10 transition-colors flex items-center justify-between"
              >
                <span>Ghulam&apos;s Personal Portfolio</span>
                <ExternalLink size={13} />
              </a>
              <a
                href="https://ghulam-mustafa.com/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-3 min-h-[44px] rounded-md text-xs font-medium text-[var(--color-text-muted)] hover:bg-white/[0.06] hover:text-[var(--color-text-main)] transition-colors flex items-center justify-between"
              >
                <span>Engineering Architecture Blog</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </nav>

          <div className="pt-6 border-t border-[var(--color-border)] space-y-3">
            <Link
              href="/agency#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 rounded-md bg-[var(--color-cta-bg)] py-3 text-sm font-semibold text-[var(--color-cta-text)] active:bg-[var(--color-cta-bg)] transition-colors"
            >
              Start a Project Discovery
              <ArrowUpRight size={16} />
            </Link>
            <p className="text-center font-mono text-[0.65rem] text-[var(--color-text-muted)]">
              Q4 ENGAGEMENTS OPEN · RESPONSE WITHIN 24H
            </p>
          </div>
        </div>
      )}
    </header>
  )
}
