import type { MetadataRoute } from 'next'
import { projects, services } from '@/data/portfolioData'
import { seoServices } from '@/data/seoServices'
import { blogPosts } from '@/data/blogPosts'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ghulam-mustafa.com'

  // Only canonical indexable 200 OK pages (excluding /scanned redirect and /qr utility)
  const staticRoutes = ['', '/about', '/projects', '/blog'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '/blog' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1 : route === '/blog' ? 0.9 : route === '/projects' ? 0.85 : 0.8,
  }))

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const allServices = [...services, ...seoServices]
  const serviceRoutes = allServices.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...staticRoutes, ...blogRoutes, ...projectRoutes, ...serviceRoutes]
}
