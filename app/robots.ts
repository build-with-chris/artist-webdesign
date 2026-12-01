import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

// Alle Suchmaschinen und KI-Suchen duerfen die Seite lesen. Nur die
// Formular-Schnittstelle bleibt aussen vor, dort gibt es nichts zu finden.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
