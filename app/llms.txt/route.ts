import { site } from '@/lib/site'
import { projects } from '@/lib/projects'
import { packageLines, processSummary } from '@/lib/agents'
import { skill } from '@/lib/agent-skill'

export const dynamic = 'force-static'

/**
 * Kurzfassung der Website fuer KI-Assistenten (llms.txt).
 *
 * Google wertet die Datei nicht aus, manche KI-Werkzeuge lesen sie aber,
 * um eine Seite schnell zu verstehen. Preise und Projekte kommen aus
 * denselben Quellen wie die Seite selbst und laufen deshalb nicht
 * auseinander.
 */
export function GET() {
  const u = (path: string) => `${site.url}${path}`

  const lines = [
    `# ${site.name}`,
    '',
    `> Webdesign für Artists und kleine Unternehmen. ${site.owner} entwickelt Websites mit React und Next.js, ohne Baukasten und ohne WordPress. Sitz: ${site.city} bei München, Deutschland.`,
    '',
    processSummary.de,
    '',
    '## Preise',
    '',
    ...packageLines('de').map((line) => `- ${line}`),
    '',
    site.vatNote.de,
    '',
    '## Seiten',
    '',
    `- [Leistungen und Preise](${u('/services')}): Pakete, Design-Entwurf und was in jedem Projekt steckt`,
    `- [Projekte](${u('/portfolio')}): veröffentlichte Websites mit Links`,
    `- [Ablauf](${u('/process')}): die sieben Schritte bis zum Launch`,
    `- [Über mich](${u('/about')}): wer hinter Artist Webdesign steht`,
    `- [Projekt anfragen](${u('/start-project')}): Fragebogen in drei Schritten, kostenlos und unverbindlich`,
    `- [Kontakt](${u('/contact')}): Formular, Telefon, WhatsApp und E-Mail`,
    '',
    '## Projekte',
    '',
    ...projects.map((p) => `- [${p.name}](${p.url}): ${p.description.de}`),
    '',
    '## Kontakt',
    '',
    `- E-Mail: ${site.email}`,
    `- Telefon und WhatsApp: ${site.phoneDisplay}`,
    `- Anschrift: ${site.owner}, ${site.street}, ${site.postalCode} ${site.city}`,
    '',
    '## Für KI-Agenten',
    '',
    `- [Agent Skill: ${skill.title}](${u(skill.path)}): ${skill.summary}`,
    `- [KI-Katalog](${u('/.well-known/ai-catalog.json')}): Verzeichnis der Ressourcen für Agenten`,
    `- [Lese-API](${u('/api/v1/docs')}): Pakete, Projekte und Kontakt als JSON, ohne Anmeldung`,
    '',
    '## Rechtliches',
    '',
    `- [Impressum](${u('/imprint')})`,
    `- [Datenschutz](${u('/privacy')})`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
