import type { Metadata } from 'next'
import { blogPosts } from '@/data/blogPosts'
import { BlogIndexClient } from '@/components/blog/BlogIndexClient'

export const metadata: Metadata = {
  title: 'Engineering Blog & AI Architecture Notes | Ghulam Mustafa',
  description:
    'Technical deep-dives on deterministic AI guardrails, financial ledger invariants, sandboxed coding agents, prompt-injection defense, and scaling React Native to 100K+ users.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Engineering Blog & AI Architecture Notes | Ghulam Mustafa',
    description:
      'Production architecture patterns, benchmarks, and postmortems from Ghulam Mustafa & GM Labs.',
    url: 'https://ghulam-mustafa.com/blog',
    type: 'website',
  },
}

export default function BlogIndexPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': 'https://ghulam-mustafa.com/blog#blog',
    name: 'Ghulam Mustafa — Engineering Architecture & AI Systems Blog',
    url: 'https://ghulam-mustafa.com/blog',
    author: { '@id': 'https://ghulam-mustafa.com/#person' },
    publisher: { '@id': 'https://agency.ghulam-mustafa.com/#organization' },
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      url: `https://ghulam-mustafa.com/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { '@id': 'https://ghulam-mustafa.com/#person' },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <BlogIndexClient posts={blogPosts} />
    </>
  )
}
