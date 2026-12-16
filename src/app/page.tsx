import { HeroSection } from '@/sections/HeroSection'
import { IntroVideoSection } from '@/sections/IntroVideoSection'
import { AchievementsSection } from '@/sections/AchievementsSection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { ServicesSection } from '@/sections/ServicesSection'
import { SkillsSection } from '@/sections/SkillsSection'
import { ExperienceSection } from '@/sections/ExperienceSection'
import { EducationSection } from '@/sections/EducationSection'
import { TestimonialsSection } from '@/sections/TestimonialsSection'
import { AIFocusSection } from '@/sections/AIFocusSection'
import { FAQSection } from '@/sections/FAQSection'
import { ContactSection } from '@/sections/ContactSection'

export const metadata = {
  alternates: {
    canonical: '/',
  },
}

// Google requires ProfilePage.mainEntity to be a Person/Organization with a
// name. A bare @id reference is valid schema.org but Search Console's
// validator flags it as an invalid Profile page item, so the Person is
// typed and named inline (same @id as the canonical Person in layout.tsx).
const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': 'https://ghulam-mustafa.com/#profile',
  url: 'https://ghulam-mustafa.com',
  dateModified: '2026-12-16',
  isPartOf: {
    '@type': 'WebSite',
    '@id': 'https://ghulam-mustafa.com/#website',
    name: 'Ghulam Mustafa — Portfolio',
  },
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://ghulam-mustafa.com/#person',
    name: 'Ghulam Mustafa',
    alternateName: 'GhulamMustufa',
    jobTitle: 'Senior Full-Stack & Mobile Engineer; AI Engineer (LLM, RAG, agents); Founder & Lead Engineer, GM Labs',
    description:
      'Senior full-stack, mobile and AI engineer specialising in LLM integration, agentic workflows and RAG with guardrails, evals and human approval. React, React Native, Next.js, Node.js. Previously Lumida Wealth; founder of GM Labs.',
    image: 'https://ghulam-mustafa.com/photo.jpg',
    url: 'https://ghulam-mustafa.com',
    sameAs: [
      'https://github.com/GhulamMustufa',
      'https://www.linkedin.com/in/ghulam909',
    ],
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <HeroSection />
      <IntroVideoSection />
      <AchievementsSection />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <TestimonialsSection />
      <AIFocusSection />
      <FAQSection />
      <ContactSection />
    </>
  )
}
