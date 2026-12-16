import type { Metadata } from 'next'
import { AchievementsSection } from '@/sections/AchievementsSection'
import { SkillsSection } from '@/sections/SkillsSection'
import { ExperienceSection } from '@/sections/ExperienceSection'
import { EducationSection } from '@/sections/EducationSection'

export const metadata: Metadata = {
  title: 'About — Senior Software Engineer & AI Architect',
  description:
    'Background, engineering philosophy, and enterprise track record of Ghulam Mustafa. Over 5 years scaling React Native mobile apps and autonomous AI SaaS platforms.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Ghulam Mustafa | Senior Software Engineer & AI Architect',
    description:
      'Learn about Ghulam Mustafa: Senior Software Engineer with zero-rollback releases on high-net-worth fintech platforms and apps serving 100K+ active users.',
    url: 'https://ghulam-mustafa.com/about',
  },
}

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-main)' }}>About Me</h1>
        <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
          I am a Senior Software Engineer specializing in frontend and mobile development, with a strong focus on AI integration and scalable SaaS architectures. Here is a summary of my background, skills, and experience.
        </p>
        <p className="text-lg mt-4" style={{ color: 'var(--color-text-secondary)' }}>
          Most recently, I was a Senior Software Engineer at Lumida Wealth (US WealthTech), following three years at Udhaar Book building fintech products used by 100K+ people. I now build safe-AI products and take selective client pilots through GM Labs, my founder-led studio, while exploring my next senior full-time role — the right team where I can go deep on one product.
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
