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

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': 'https://ghulam-mustafa.com/#profile',
  url: 'https://ghulam-mustafa.com',
  isPartOf: {
    '@id': 'https://ghulam-mustafa.com/#website',
  },
  mainEntity: {
    '@id': 'https://ghulam-mustafa.com/#person',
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
