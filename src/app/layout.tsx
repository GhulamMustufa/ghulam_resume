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
    default: 'Ghulam Mustafa | Senior Software Engineer | Web, Mobile & AI',
    template: '%s | Ghulam Mustafa',
  },
  description:
    'Senior Software Engineer building production-grade SaaS, web/mobile applications, backend systems, and AI-powered products across the full stack.',
  authors: [{ name: 'Ghulam Mustafa' }],

  openGraph: {
    title: {
      default: 'Ghulam Mustafa | Senior Software Engineer | Web, Mobile & AI',
      template: '%s | Ghulam Mustafa',
    },
    description:
      'Senior Software Engineer building production-grade SaaS, web/mobile applications, backend systems, and AI-powered products across the full stack.',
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
      default: 'Ghulam Mustafa | Senior Software Engineer | Web, Mobile & AI',
      template: '%s | Ghulam Mustafa',
    },
    description: 'Senior Software Engineer building production-grade SaaS, web/mobile applications, backend systems, and AI-powered products across the full stack.',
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://agency.ghulam-mustafa.com/#organization',
      name: 'GM Labs',
      url: 'https://agency.ghulam-mustafa.com',
      email: 'hello@ghulam-mustafa.com',
      founder: { '@id': 'https://ghulam-mustafa.com/#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://ghulam-mustafa.com/#person',
      name: 'Ghulam Mustafa',
      jobTitle: 'Senior Software Engineer; Founder & Lead Engineer, GM Labs',
      description:
        'Senior Software Engineer building production-grade SaaS, React Native mobile apps, distributed backends, and deterministic AI systems.',
      image: 'https://ghulam-mustafa.com/photo.jpg',
      url: SITE_URL,
      email: 'hello@ghulam-mustafa.com',
      worksFor: { '@id': 'https://agency.ghulam-mustafa.com/#organization' },
      sameAs: [
        'https://github.com/GhulamMustufa',
        'https://www.linkedin.com/in/ghulam909',
        'https://twitter.com/GhulamMustufa',
        'https://agency.ghulam-mustafa.com',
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
        'Deterministic AI Guardrails',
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
    {
      '@type': 'WebSite',
      '@id': 'https://ghulam-mustafa.com/#website',
      name: 'Ghulam Mustafa — Portfolio',
      url: SITE_URL,
      publisher: { '@id': 'https://ghulam-mustafa.com/#person' },
    },
  ],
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
            __html: `try{const t=localStorage.getItem('portfolio-theme');const valid=['dark-ide','light','dark-midnight','dark-graphite','dark-oled','dark-violet','light-minimal','light-warm','light-mono'];if(valid.includes(t))document.documentElement.setAttribute('data-theme',t);else document.documentElement.setAttribute('data-theme','dark-ide')}catch(e){document.documentElement.setAttribute('data-theme','dark-ide')}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
