import type { NextRequest } from 'next/server'
import { routes, site } from '@/lib/site'
import { pageMarkdown } from '@/lib/page-markdown'
import { contentSignal } from '@/lib/agents'

/**
 * Markdown-Fassung einer Seite. Erreichbar ueber
 * - /services.md (und /index.md fuer die Startseite) und
 * - /services mit dem Kopf "Accept: text/markdown".
 * Beides leitet next.config.js intern hierher um.
 *
 * Die Route holt sich die fertige HTML-Seite und wandelt sie um. Das
 * Ergebnis bleibt eine Stunde im Vercel-Cache, danach wird es im
 * Hintergrund erneuert.
 */
export async function GET(request: NextRequest, ctx: RouteContext<'/md/[[...path]]'>) {
  const { path: segments = [] } = await ctx.params
  const path = `/${segments.join('/')}`

  if (!(routes as readonly string[]).includes(path)) {
    return new Response('Nicht gefunden\n', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  // Ausdruecklich HTML anfordern, sonst landet der Abruf wieder hier.
  const page = await fetch(new URL(path, request.nextUrl.origin), {
    headers: { Accept: 'text/html' },
    next: { revalidate: 3600 },
  })
  if (!page.ok) {
    console.error(`Markdown: ${path} lieferte ${page.status}`)
    return new Response('Seite gerade nicht verfuegbar\n', {
      status: 502,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    })
  }

  const canonical = `${site.url}${path === '/' ? '' : path}`

  return new Response(pageMarkdown(await page.text(), path), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      // Dieselbe Adresse liefert je nach Accept HTML oder Markdown.
      Vary: 'Accept',
      // Suchmaschinen sollen die HTML-Seite fuehren, nicht die .md-Adresse.
      Link: `<${canonical}>; rel="canonical"`,
      'Content-Signal': contentSignal,
    },
  })
}
