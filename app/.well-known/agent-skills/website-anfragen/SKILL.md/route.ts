import { publicHeaders, skillMarkdown } from '@/lib/agent-skill'

export const dynamic = 'force-static'

/**
 * Der Skill selbst. Die Pruefsumme in index.json und ai-catalog.json wird
 * ueber genau diesen Text gebildet, deshalb hier nichts mehr anhaengen.
 */
export function GET() {
  return new Response(skillMarkdown(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', ...publicHeaders },
  })
}
