import { site } from '@/lib/site'
import { contentSignal } from '@/lib/agents'

export const dynamic = 'force-static'

/**
 * robots.txt als eigene Route statt ueber app/robots.ts: Next.js kennt die
 * Zeile Content-Signal nicht und wuerde sie nicht ausgeben.
 *
 * Alle duerfen alles lesen ausser der Formular-Schnittstelle. Die Lese-API
 * unter /api/v1 ist ausdruecklich fuer Programme da und bleibt offen. Das gilt
 * fuer Suchmaschinen, KI-Suchen, KI-Assistenten und auch fuers Training.
 *
 * Warum dann ueberhaupt eigene Gruppen fuer KI-Bots? Ein Bot, dessen Name
 * in einer Gruppe steht, liest nur diese Gruppe und ignoriert die mit dem
 * Stern (RFC 9309). Die Gruppen halten fest, dass die Freigabe Absicht ist,
 * und machen spaeter eine Aenderung pro Zweck einfach. Jede Gruppe braucht
 * deshalb alle Regeln selbst, auch das Disallow fuer /api/contact.
 *
 * Content-Signal ist eine erklaerte Absicht (Cloudflare, Entwurf), keine
 * Sperre. Google wertet sie nicht aus.
 */

const groups: { comment: string; agents: string[] }[] = [
  {
    comment: 'Suchindex von KI-Suchen',
    agents: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'],
  },
  {
    comment: 'Abrufe, die eine Person im KI-Assistenten ausloest',
    agents: ['ChatGPT-User', 'Claude-User', 'Perplexity-User', 'MistralAI-User'],
  },
  {
    comment: 'Training von KI-Modellen',
    agents: [
      'GPTBot',
      'ClaudeBot',
      'Google-Extended',
      'Applebot-Extended',
      'CCBot',
      'meta-externalagent',
    ],
  },
]

// /md/ ist nur das interne Ziel der Markdown-Fassungen. Oeffentlich sind
// sie unter /seite.md erreichbar, dort steht auch der Verweis aufs Original.
const rules = [
  'Allow: /',
  'Disallow: /api/contact',
  'Disallow: /md/',
  `Content-Signal: ${contentSignal}`,
]

export function GET() {
  const lines = [
    '# Alle Suchmaschinen und KI-Dienste duerfen die Seite lesen.',
    '# Nur die Formular-Schnittstelle unter /api/contact bleibt aussen vor.',
    'User-Agent: *',
    ...rules,
    '',
    ...groups.flatMap((group) => [
      `# ${group.comment}`,
      ...group.agents.map((agent) => `User-Agent: ${agent}`),
      ...rules,
      '',
    ]),
    `Sitemap: ${site.url}/sitemap.xml`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
