import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Fraunces, Public_Sans, IBM_Plex_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import { PortfolioShell } from '@/components/layout/PortfolioShell'
import { DynamicScrollToTop } from '@/components/ui/DynamicScrollToTop'

const displayFont = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const bodyFont = Public_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

const monoFont = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400','500','600'], variable: '--font-mono', display: 'swap' })

const SITE_URL = 'https://ghulam-mustafa.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Ghulam Mustafa | Senior Full-Stack, Mobile & AI Engineer',
    template: '%s | Ghulam Mustafa',
  },
  description:
    'Senior full-stack, mobile and AI engineer. I build AI agents, RAG and LLM features with guardrails, evals and human approval — on React, React Native, Next.js and Node.js.',
  authors: [{ name: 'Ghulam Mustafa' }],

  openGraph: {
    title: {
      default: 'Ghulam Mustafa | Senior Full-Stack, Mobile & AI Engineer',
      template: '%s | Ghulam Mustafa',
    },
    description:
      'Senior full-stack, mobile and AI engineer. I build AI agents, RAG and LLM features with guardrails, evals and human approval — on React, React Native, Next.js and Node.js.',
    type: 'website',
    url: SITE_URL,
    siteName: 'Ghulam Mustafa — Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ghulam Mustafa | Senior Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: {
      default: 'Ghulam Mustafa | Senior Full-Stack, Mobile & AI Engineer',
      template: '%s | Ghulam Mustafa',
    },
    description: 'Senior full-stack, mobile and AI engineer. I build AI agents, RAG and LLM features with guardrails, evals and human approval — on React, React Native, Next.js and Node.js.',
    images: ['/og-image.jpg'],
  },

  icons: {
    icon: [
      { url: '/icon-light.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark.png', media: '(prefers-color-scheme: dark)' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

// Canonical entity graph — defined exactly once per page, host-aware.
// Previously the agency homepage carried TWO definitions of the same
// #organization @id (Organization here + ProfessionalService in the agency
// page) and a partial duplicate #person, which Search Console flagged as
// invalid Profile page structured data. The full Organization/
// ProfessionalService definition now lives here only; references elsewhere
// carry @type + name alongside the @id so Google's validator can resolve them.
function buildJsonLd(isAgency: boolean) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': 'https://agency.ghulam-mustafa.com/#organization',
        name: 'GM Labs',
        alternateName: 'GM Labs Technology Consulting',
        url: 'https://agency.ghulam-mustafa.com',
        logo: 'https://agency.ghulam-mustafa.com/logo.png',
        image: 'https://agency.ghulam-mustafa.com/og-image.jpg',
        description:
          'AI agents, RAG and LLM features, plus mobile apps and web products for startups and growth-stage teams. You work with the founder directly.',
        email: 'hello@ghulam-mustafa.com',
        founder: {
          '@type': 'Person',
          '@id': 'https://ghulam-mustafa.com/#person',
          name: 'Ghulam Mustafa',
        },
        areaServed: 'Worldwide',
        serviceType: [
          'AI Agent Development',
          'Cross-Platform Mobile App Engineering',
          'SaaS Web Application Architecture',
          'Cloud Infrastructure & API Design',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'hello@ghulam-mustafa.com',
          contactType: 'customer support',
          availableLanguage: ['English', 'Urdu'],
        },
      },
      {
        '@type': 'Person',
        '@id': 'https://ghulam-mustafa.com/#person',
        name: 'Ghulam Mustafa',
        alternateName: 'GhulamMustufa',
        jobTitle: 'Senior Full-Stack & Mobile Engineer; AI Engineer (LLM, RAG, agents); Founder & Lead Engineer, GM Labs',
        description:
          'Senior full-stack, mobile and AI engineer specialising in LLM integration, agentic workflows and RAG with guardrails, evals and human approval. React, React Native, Next.js, Node.js. Previously Lumida Wealth; founder of GM Labs.',
        image: 'https://ghulam-mustafa.com/photo.jpg',
        url: SITE_URL,
        email: 'hello@ghulam-mustafa.com',
        worksFor: {
          '@type': 'Organization',
          '@id': 'https://agency.ghulam-mustafa.com/#organization',
          name: 'GM Labs',
        },
        sameAs: [
          'https://github.com/GhulamMustufa',
          'https://www.linkedin.com/in/ghulam909',
        ],
        knowsAbout: [
          'React',
          'React Native',
          'Next.js',
          'TypeScript',
          'Node.js',
          'NestJS',
          'PostgreSQL',
          'pgvector RAG',
          'LLM Integration',
          'AI Agents',
          'Agentic Workflows',
          'AI Guardrails, Evals and Human Approval',
          'Docker',
          'Prisma',
          'Sentry',
          'Stripe',
          'Hermes',
          'Offline-First Mobile Architecture',
          'SaaS Architecture',
          'OpenAI API',
          'Firebase',
        ],
      },
      isAgency
        ? {
            '@type': 'WebSite',
            '@id': 'https://agency.ghulam-mustafa.com/#website',
            name: 'GM Labs',
            url: 'https://agency.ghulam-mustafa.com',
            publisher: {
              '@type': 'Organization',
              '@id': 'https://agency.ghulam-mustafa.com/#organization',
              name: 'GM Labs',
            },
          }
        : {
            '@type': 'WebSite',
            '@id': 'https://ghulam-mustafa.com/#website',
            name: 'Ghulam Mustafa — Portfolio',
            url: SITE_URL,
            publisher: {
              '@type': 'Person',
              '@id': 'https://ghulam-mustafa.com/#person',
              name: 'Ghulam Mustafa',
            },
          },
    ],
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers()
  const isAgencyHeader = headersList.get('x-is-agency') === '1'
  const host = headersList.get('x-forwarded-host') || headersList.get('host') || ''
  const isAgency = isAgencyHeader || host.startsWith('agency.') || host === 'agency.ghulam-mustafa.com'

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
      style={{ fontFamily: 'var(--font-body, ui-sans-serif, system-ui)' }}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent theme flash before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('portfolio-theme')||(document.cookie.match(/portfolio-theme=(light|dark)/)||[])[1];document.documentElement.setAttribute('data-theme',t&&t.indexOf('dark')===0?'dark':'light')}catch(e){document.documentElement.setAttribute('data-theme','light')}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(isAgency)) }}
        />
      </head>
      <body>
        <PortfolioShell isAgencyInitial={isAgency}>{children}</PortfolioShell>
        <DynamicScrollToTop />
        
        {/* Vercel Analytics (Standard First-Party Analytics) */}
        <Analytics />
        
        {/* 
          10x Ad-Blocker Bypass Analytics (Self-Hosted Umami/Plausible).
          Once your VPS is running, uncomment this script. 
          Ad-blockers won't block it because it requests a local asset '/assets/ui-metrics.js' 
          and sends data to a local API route '/api/ui-metrics/send', both of which are 
          secretly rewritten by next.config.ts to your stats.ghulam-mustafa.com server!
        */}
        {/* <script defer src="/assets/ui-metrics.js" data-website-id="your-uuid-here" data-host-url="/api/ui-metrics/send"></script> */}
      </body>
    </html>
  )
}
