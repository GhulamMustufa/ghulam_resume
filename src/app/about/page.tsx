import type { Metadata } from 'next'
import { AchievementsSection } from '@/sections/AchievementsSection'
import { SkillsSection } from '@/sections/SkillsSection'
import { ExperienceSection } from '@/sections/ExperienceSection'
import { EducationSection } from '@/sections/EducationSection'

export const metadata: Metadata = {
  title: 'About — Senior Full-Stack, Mobile & AI Engineer (LLM, RAG, Agents), Founder of GM Labs',
  description:
    'Ghulam Mustafa: senior full-stack, mobile and AI engineer in Kuala Lumpur — LLM integration, agentic workflows and RAG. Lumida Wealth, Udhaar Book (100K+ users), Dastgyr, Unilever — now running GM Labs.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Ghulam Mustafa | AI Engineer, Founder & Lead Engineer at GM Labs',
    description:
      'Zero rollbacks across 6+ sprints at Lumida Wealth, apps used by 100K+ people at Udhaar Book, and AI products with checks and human approval.',
    url: 'https://ghulam-mustafa.com/about',
  },
}

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-main)' }}>About Me</h1>
        <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
          I&apos;m Ghulam, a senior full-stack, mobile and AI engineer based in Kuala Lumpur. Five-plus years shipping React, React Native and Node products, and I specialise in the AI layer on top: LLM integration, agentic workflows and RAG with guardrails and human approval. Most recently Lumida Wealth, before that three years at Udhaar Book (100K+ users).
        </p>
        <p className="text-lg mt-4" style={{ color: 'var(--color-text-secondary)' }}>
          Now I run GM Labs, my studio, taking a small number of AI pilots — and I&apos;m exploring my next senior full-time role, the right team where I can go deep on one product. Either door, you work with me directly.
        </p>
      </div>
      
      <div className="flex flex-col gap-12">
        <AchievementsSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
      </div>
    </div>
  )
}
