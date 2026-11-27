import type { MetadataRoute } from 'next'
import { siteUrl, nav } from '@/lib/site'
import { projects } from '@/lib/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    ...nav.map((n) => ({ url: `${siteUrl}${n.href === '/' ? '' : n.href}`, lastModified: now, priority: n.href === '/' ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, lastModified: now, priority: 0.6 })),
  ]
}
