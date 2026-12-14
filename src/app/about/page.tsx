import type { Metadata } from 'next'
import { AchievementsSection } from '@/sections/AchievementsSection'
import { SkillsSection } from '@/sections/SkillsSection'
import { ExperienceSection } from '@/sections/ExperienceSection'
import { EducationSection } from '@/sections/EducationSection'

export const metadata: Metadata = {
  title: 'About Ghulam Mustafa | Senior Full-Stack, Mobile & AI Engineer',
  description:
    'Ghulam Mustafa’s experience building mobile apps, web platforms and generative AI features for fintech, retail and logistics.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Ghulam Mustafa | Senior Full-Stack, Mobile & AI Engineer',
    description:
      'Explore Ghulam Mustafa’s engineering roles, contributions to mobile and web products, technical skills and education.',
    url: 'https://ghulam-mustafa.com/about',
  },
}

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-main)' }}>About Me</h1>
        <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
          I’m Ghulam Mustafa, a senior software engineer based in Kuala Lumpur. I started with React and React Native. Working on retail orders and digital ledgers took me deeper into APIs, databases and offline storage. At Lumida Wealth, I integrated the OpenAI API into investment dashboards. My independent AI engineering work includes document retrieval, LLM evaluation and agents that test code changes.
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
