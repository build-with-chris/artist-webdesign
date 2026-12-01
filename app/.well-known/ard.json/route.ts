import { aiCatalog, publicHeaders } from '@/lib/agent-skill'

export const dynamic = 'force-static'

/** Agentic Resource Discovery: neuerer Name fuer /.well-known/ai-catalog.json. */
export function GET() {
  return Response.json(aiCatalog(), { headers: publicHeaders })
}
