import { aiCatalog, publicHeaders } from '@/lib/agent-skill'

export const dynamic = 'force-static'

/**
 * Katalog der Ressourcen fuer KI-Agenten (AI Catalog, Entwurf). Derselbe
 * Inhalt liegt unter /.well-known/ard.json, dem neueren Namen.
 */
export function GET() {
  return Response.json(aiCatalog(), { headers: publicHeaders })
}
