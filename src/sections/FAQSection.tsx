'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: "What's your typical project timeline?",
    answer:
      "For a first version with one main workflow, I usually plan for four to eight weeks. A larger SaaS product or AI integration can take three to six months. I can give a better estimate after seeing the requirements.",
  },
  {
    question: "Do you work fixed-price or hourly?",
    answer:
      "I quote fixed milestones for well-defined work. If priorities change week to week, I can work hourly or agree on a monthly retainer.",
  },
  {
    question: "What happens after delivery?",
    answer:
      "I hand over the code and documentation. Fixed-scope projects include a 30-day bug-fix period under the agreed terms. We can arrange ongoing maintenance separately.",
  },
  {
    question: "Who owns the code?",
    answer:
      "Our agreement sets out when the custom code transfers to you after payment. Existing tools and third-party packages have their own licensing terms.",
  },
  {
    question: "Can you join an existing team or codebase?",
    answer:
      "Yes. I can join a remote team in a senior engineering role or on contract. I can take ownership of a feature, work on an existing React Native or Next.js app, or help investigate performance issues.",
  },
  {
    question: "What's your communication style?",
    answer:
      "I share short written updates in Slack or WhatsApp and use a shared board for tasks. For changes that are easier to show, I can record a Loom walkthrough or schedule a call.",
  },
  {
    question: "How do you handle AI integration?",
    answer:
      "I start with a task and a few examples of a good answer. For document search, I retrieve relevant passages and give the model that context. For calculations, I keep the rules in code.",
  },
  {
    question: "Do you build for both web and mobile?",
    answer:
      "Yes. I build web apps in Next.js and mobile apps in React Native. Both can use the same API for sign-in, account data and business rules.",
  },
  {
    question: "What is your primary tech stack?",
    answer:
      "I use TypeScript with React, Next.js and React Native. For backend work I use Node.js, NestJS, PostgreSQL and Firebase. I also work with Python and AI APIs.",
  },
  {
    question: "How do we get started?",
    answer:
      "For a role, send the job description, team location and time zone. For a project, share the main problem and any deadline. We can then decide what to cover on a call.",
  },
  {
    question: "Do you offer UI/UX design services as well?",
    answer:
      "My main focus is engineering. I can implement your designs, work with your designer or turn wireframes into working screens with Tailwind UI and shadcn/ui.",
  },
  {
    question: "Can you migrate my existing React app to Next.js?",
    answer:
      "Yes. We can move one route at a time or migrate the whole app. I look at which pages need server rendering, then check page speed and indexing after the move.",
  },
  {
    question: "How do you ensure the apps you build are secure?",
    answer:
      "I review who should be able to access each record and action. Depending on the app, that can involve OAuth2 sign-in, token checks, database access policies and verification of payment events.",
  },
  {
    question: "What if my project requires complex backend infrastructure?",
    answer:
      "I use Node.js, NestJS and PostgreSQL for APIs and data storage. I can add WebSockets for live updates or separate background work from requests that users are waiting on.",
  },
  {
    question: "Do you provide long-term maintenance and support?",
    answer:
      "Yes. We can agree on monthly time for dependency updates, monitoring, server maintenance and feature work.",
  },
  {
    question: "How do you handle testing and quality assurance?",
    answer:
      "I use Jest for application logic and Cypress for user flows. After release, I use tools such as Sentry and Crashlytics to investigate errors on real devices.",
  },
  {
    question: "Can you build cross-platform mobile apps for iOS and Android?",
    answer:
      "Yes. I use React Native and Expo to share code across iOS and Android, handle platform-specific behavior and prepare releases for both stores.",
  },
  {
    question: "What industries or niches do you have experience in?",
    answer:
      "I’ve worked on wealth management, small-business payments, B2B commerce, warehouse picking and distributor ordering. My independent projects include AI tools for document search and software development.",
  },
  {
    question: "How do you manage intellectual property (IP) and NDAs?",
    answer:
      "We can sign an NDA before you share private materials. I clarify which assets you provide and what I’ll hand over in the written agreement.",
  },
  {
    question: "What is it like to work with you directly?",
    answer:
      "You discuss the requirements with the person writing the code. I can show you work in progress, explain the trade-offs and work with your existing engineers.",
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
