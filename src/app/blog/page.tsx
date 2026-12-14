import type { Metadata } from 'next'
import { blogPosts } from '@/data/blogPosts'
import { BlogIndexClient } from '@/components/blog/BlogIndexClient'

export const metadata: Metadata = {
  title: 'Engineering notes',
  description:
    'Ghulam Mustafa writes about mobile performance, testing AI tools, accounting checks and using Docker to test proposed fixes.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Engineering notes',
    description:
      'Engineering notes on React Native, backend systems and AI applications by Ghulam Mustafa.',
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
