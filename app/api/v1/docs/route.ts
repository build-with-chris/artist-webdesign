import { apiDocs } from '@/lib/public-api'

export const dynamic = 'force-static'

/** Kurze Doku der API fuer Menschen, als Markdown. */
export function GET() {
  return new Response(apiDocs(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  })
}
