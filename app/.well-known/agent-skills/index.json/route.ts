import { publicHeaders, skillsIndex } from '@/lib/agent-skill'

export const dynamic = 'force-static'

/** Verzeichnis der Agent Skills (Agent Skills Discovery RFC v0.2.0, Entwurf). */
export function GET() {
  return Response.json(skillsIndex(), { headers: publicHeaders })
}
