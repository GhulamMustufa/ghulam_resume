'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: "What's your typical project timeline?",
    answer:
      "A focused MVP is usually 4–6 weeks. Bigger builds run in fixed-scope milestones, agreed before I start — no open-ended timelines.",
  },
  {
    question: "Do you work fixed-price or hourly?",
    answer:
      "Fixed price per milestone for defined work. Monthly retainer if you need me part-time on an ongoing basis. I avoid hourly billing — it rewards slowness.",
  },
  {
    question: "What happens after delivery?",
    answer:
      "30 days of bug fixes are included. After that, a maintenance retainer if you want one, or a clean handover to your team with docs.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. Once the final milestone is paid, all intellectual property, source code, and assets are fully transferred to you.",
  },
  {
    question: "Can you join an existing team or codebase?",
    answer:
      "Yes, often. I start by reading the codebase and shipping one small fix, then take on bigger pieces — performance, tech debt, or an AI feature.",
  },
  {
    question: "What's your communication style?",
    answer:
      "Async-first: daily Slack or WhatsApp updates, a weekly Loom progress walkthrough, and a shared board so you always know exactly where things stand.",
  },
  {
    question: "How do you handle AI integration?",
    answer:
      "Yes. I've shipped OpenAI features at Lumida Wealth and built RAG with pgvector in Borderless AI. I usually start with one workflow, add checks and an eval set, and only then widen it. Anthropic and other models are fine too — the checks matter more than the model.",
  },
  {
    question: "Do you build for both web and mobile?",
    answer:
      "Yes — Next.js for web, React Native for iOS/Android, one Node/PostgreSQL backend serving both. That is how most of my products are built.",
  },
  {
    question: "What is your primary tech stack?",
    answer:
      "React and Next.js on web, React Native on mobile, TypeScript everywhere. Node.js/NestJS and PostgreSQL on the backend, Firebase where it fits.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a 15-min fit call or email me. If it is a fit, you get scope, timeline and price in writing within 48 hours.",
  },
  {
    question: "Do you offer UI/UX design services as well?",
    answer:
      "Engineering is my job. If you have designs, I build them faithfully. If not, I work with a designer or use a clean component system like shadcn/ui — I will not pretend to be a brand designer.",
  },
  {
    question: "Can you migrate my existing React app to Next.js?",
    answer:
      "Yes, route by route, with redirects so your URLs and rankings survive. I measure Core Web Vitals before and after.",
  },
  {
    question: "How do you ensure the apps you build are secure?",
    answer:
      "OAuth2/JWT auth, row-level security in PostgreSQL/Supabase, Stripe webhooks that are safe to replay, and tenant isolation tested with cross-tenant cases. The boring checklist, done properly.",
  },
  {
    question: "What if my project requires complex backend infrastructure?",
    answer:
      "Node.js/NestJS and PostgreSQL, queues for slow work, WebSockets where real-time matters. At Dastgyr that setup handled 10K+ orders a day after a 50% latency cut.",
  },
  {
    question: "Do you provide long-term maintenance and support?",
    answer:
      "Yes, on a monthly retainer: updates, monitoring, small features. Or I hand over cleanly — your call.",
  },
  {
    question: "How do you handle testing and quality assurance?",
    answer:
      "Tests where they pay off (Jest, Cypress), Sentry/Crashlytics in production, and small releases. That combination gave zero rollbacks across 6+ sprints at Lumida Wealth.",
  },
  {
    question: "Can you build cross-platform mobile apps for iOS and Android?",
    answer:
      "Yes — React Native with Expo, one codebase, both stores. Udhaar Book runs this way for 100K+ users, offline included.",
  },
  {
    question: "What industries or niches do you have experience in?",
    answer:
      "Fintech (Lumida Wealth, Udhaar Book), B2B commerce (Dastgyr, Unilever Roll), and my own AI products (Borderless AI, OmniBid).",
  },
  {
    question: "How do you manage intellectual property (IP) and NDAs?",
    answer:
      "Happy to sign an NDA before we talk details. Your code and data stay yours, and neither trains a public model.",
  },
  {
    question: "Why should I hire a freelance Senior Engineer instead of an agency?",
    answer:
      "You talk to the person writing the code. No account managers, no juniors learning on your budget, no telephone game. Senior work, direct answers.",
  }
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <section id="faqs" className="section-space scroll-mt-20 py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <p
            className="text-mono mb-2"
            style={{ color: 'var(--color-accent-text, #7c3aed)', fontSize: '0.65rem', letterSpacing: '0.18em' }}
          >
            ⬡ FAQ
          </p>
          <h2
            className="text-section-title font-bold text-2xl sm:text-4xl tracking-tight"
            style={{ color: 'var(--color-text-main)' }}
          >
            Frequently Asked Questions
          </h2>
        </div>
        
        <div 
          className="border-t transition-colors"
          style={{ borderColor: 'var(--color-border-default)' }}
        >
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="transition-colors border-b"
                style={{ 
                  borderColor: 'var(--color-border-default)',
                  backgroundColor: isOpen ? 'var(--color-bg-subtle)' : 'transparent'
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between py-5 px-3 sm:px-4 text-left focus:outline-none transition-colors group"
                  aria-expanded={isOpen}
                >
                  <span 
                    className="text-base sm:text-lg font-medium pr-4 transition-colors group-hover:opacity-80"
                    style={{ color: 'var(--color-text-main)' }}
                  >
                    {faq.question}
                  </span>
                  <span 
                    className="flex-shrink-0 h-6 w-6 rounded-md flex items-center justify-center transition-transform duration-200"
                    style={{ 
                      color: 'var(--color-text-muted)',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)'
                    }}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div 
                        className="px-3 sm:px-4 pb-5 text-sm sm:text-base leading-relaxed"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
