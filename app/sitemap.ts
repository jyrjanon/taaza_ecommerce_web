import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://taaza.com' // Update with your actual domain
  const currentDate = new Date();

  // Static pages
  const routes: MetadataRoute.Sitemap = ['', '/about', '/shop', '/contact'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: (route === '' ? 'daily' : 'weekly') as 'daily' | 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }))

  // Add product categories (if you have dynamic product pages in the future)
  const categories: MetadataRoute.Sitemap = ['chicken', 'mutton', 'fish', 'seafood', 'ready-to-cook'].map((category) => ({
    url: `${baseUrl}/shop?category=${category}`,
    lastModified: currentDate,
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }))

  // Additional pages you might add later
  const additionalPages: MetadataRoute.Sitemap = ['/faq', '/privacy', '/terms', '/delivery', '/deals'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [...routes, ...categories, ...additionalPages]
}
