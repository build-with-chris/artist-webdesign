import type { MetadataRoute } from 'next'
import { routes, site } from '@/lib/site'

// Ein festes Datum statt "jetzt": Sonst meldet jeder Build alle Seiten als
// geaendert, und Google lernt, der Angabe nicht mehr zu trauen.
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path === '/' ? '' : path}`,
    lastModified: site.updated,
  }))
}
