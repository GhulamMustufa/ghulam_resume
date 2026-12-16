import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, Download, ShieldCheck } from 'lucide-react'
import { agencyBrand } from '@/data/agencyData'

export const metadata: Metadata = {
  title: 'Safe AI Launch Checklist — Free',
  description:
    'Free Safe AI Launch Checklist from GM Labs: 15 practical checks across guardrails, evals, human approval, cost/latency and privacy before you ship AI features to real users.',
  alternates: {
    canonical: '/checklist',
  },
}

const groups: { title: string; items: string[] }[] = [
  {
    title: 'Guardrails',
    items: [
      'Deterministic code checks every AI output before it reaches a user (format, ranges, business rules) — the model never has the final word alone.',
      'Prompt-injection defense: user input is treated as data, never as instructions, and tool calls are allow-listed.',
      'Safe fallback: when the model is unsure or fails, the product degrades gracefully instead of guessing.',
    ],
  },
  {
    title: 'Evals',
    items: [
      'An eval set of real cases (start with 25–50) runs before every release, with a pass threshold you agreed in advance.',
      'You track quality over time, not once — model or prompt changes re-run the same evals.',
      'Failure cases are logged and reviewed weekly; each one becomes a new eval case.',
    ],
  },
  {
    title: 'Human Approval',
    items: [
      'High-stakes actions (money, messages to customers, deletions) require a human approve step.',
      'Reviewers see the AI suggestion, the evidence behind it, and a one-click reject.',
      'Approval rate and override reasons are measured — they tell you where the AI is weak.',
    ],
  },
  {
    title: 'Cost & Latency',
    items: [
      'Per-request token budget and timeout are set in code, with alerts before the bill surprises you.',
      'Cheap model first, expensive model only where evals prove it earns its cost.',
      'Caching and streaming keep perceived latency low; p95 latency is measured, not guessed.',
    ],
  },
  {
    title: 'Privacy & Data',
    items: [
      'Your data never trains public models; zero-retention options are enabled where available.',
      'PII is minimized or redacted before it leaves your infrastructure.',
      'You can answer, in one sentence, what data the AI sees, where it goes, and how long it is kept.',
    ],
  },
]

export default function SafeAiChecklistPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <Link
        href="/agency"
        className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft size={14} />
        Back to GM Labs
      </Link>

      <div className="border-b border-white/[0.08] pb-6 mb-8 sm:mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
          <ShieldCheck size={13} />
          FREE CHECKLIST · NO EMAIL REQUIRED
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Safe AI Launch Checklist
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
          15 practical checks before you ship an AI feature to real users. The principle behind
          every item: <strong className="text-white">AI suggests, code checks, a human approves.</strong>{' '}
          This is the same checklist GM Labs uses to scope the 7-day Safe AI Pilot.
        </p>
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <a
            href="/safe-ai-launch-checklist.md"
            download
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-all"
          >
            <Download size={15} />
            Download checklist (.md)
          </a>
          <a
            href="https://cal.com/ghulam-mustafa-ecxxcu/15min"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/[0.08] hover:border-white/20 transition-all"
          >
            Book a 15-min fit call
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <div className="space-y-8">
        {groups.map((group, gi) => (
          <section key={group.title}>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-3">
              {gi + 1}. {group.title}
            </h2>
            <div className="space-y-2.5">
              {group.items.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 sm:p-4 text-xs sm:text-sm text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-2xl sm:rounded-3xl border border-blue-500/20 bg-gradient-to-b from-blue-950/20 via-white/[0.02] to-transparent p-6 sm:p-8 text-center">
        <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
          Want this done for you in 7 days?
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl mx-auto">
          The Safe AI Pilot adds one AI workflow to your product — fixed scope, USD 750–1,500,
          guardrails, evals and human approval built in. Or email{' '}
          <a href={`mailto:${agencyBrand.email}`} className="font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4">
            {agencyBrand.email}
          </a>
          .
        </p>
        <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <a
            href="https://cal.com/ghulam-mustafa-ecxxcu/15min"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-all"
          >
            Book a 15-min fit call
            <ArrowRight size={15} />
          </a>
          <Link
            href="/agency"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/[0.08] hover:border-white/20 transition-all"
          >
            Back to GM Labs
          </Link>
        </div>
      </div>
    </div>
  )
}
