export type BlogPillar = 'AI Systems' | 'Fintech & Security' | 'Mobile & Cloud'

export interface BlogSection {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
  links?: { label: string; href: string }[]
  codeSnippet?: {
    lang: string
    title: string
    code: string
  }
}

export interface BlogPost {
  slug: string
  title: string
  subtitle: string
  description: string
  pillar: BlogPillar
  publishedAt: string
  updatedAt: string
  readingTime: string
  tags: string[]
  relatedProjectSlug?: string
  relatedServiceSlug: string
  relatedPostSlugs?: string[]
  invariant: string
  tldr: string[]
  architectureFlow?: {
    title: string
    steps: { label: string; detail: string }[]
  }
  comparisonTable?: {
    caption: string
    headers: string[]
    rows: string[][]
  }
  sections: BlogSection[]
  faqs: { question: string; answer: string }[]
}
