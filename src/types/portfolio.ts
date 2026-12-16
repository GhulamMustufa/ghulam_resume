import type React from 'react'

export type IconComponent = React.ComponentType<{ size?: number; className?: string }>

export type Stat = {
  label: string
  value: string
}

export type Achievement = {
  metric: string
  statement: string
  company: string
}

export type Project = {
  slug: string
  title: string
  category: string
  track?: 'client' | 'ai-systems' | 'enterprise-rd'
  showOnHomepage?: boolean
  repoUrl?: string
  problem: React.ReactNode
  solution: React.ReactNode
  result: React.ReactNode
  shortProblem?: string
  shortSolution?: string
  shortResult?: string
  seoDescription?: string
  metrics: string[]
  stack: string[]
  url?: string
  image?: string
  imageDark?: string
  imageLight?: string
}

export type SkillGroup = {
  name: string
  items: string[]
}

export type Experience = {
  role: string
  company: string
  period: string
  mode: string
  highlight: string
  outcomes: string[]
}

export type AIFocusItem = {
  title: string
  description: string
  status: 'shipping' | 'active' | 'building'
}

export type ContactAction = {
  label: string
  href: string
  icon: IconComponent
}

export type ContactDetail = {
  label: string
  value: string
  href?: string
  icon: IconComponent
}

export type Education = {
  institute: string
  degree: string
  years: string
  note?: string
}

export type Testimonial = {
  quote: string
  author: string
  rating?: number
  platform?: string
}

export type SocialLink = {
  label: string
  href: string
  icon: IconComponent
}

export type Service = {
  slug: string
  title: string
  description: string
  tags: string[]
  icon: IconComponent
  
  // SEO & Production Page Content Fields
  showOnHomepage?: boolean
  metricDrivenHeader?: string
  capabilities?: string[]
  caseStudySlugs?: string[]
  faqs?: { question: string; answer: string }[]
  // Phase 3 hub-page fields
  intro?: string
  proof?: { value: string; label: string }[]
  process?: { step: string; detail: string }[]
  relatedBlogSlugs?: string[]
}
