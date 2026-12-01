import { createHash } from 'node:crypto'
import { site } from './site'
import { projects } from './projects'
import { packageLines, pages, processSummary } from './agents'

/**
 * Der Agent Skill "website-anfragen" und die Verzeichnisse, die auf ihn
 * zeigen. Nur auf dem Server benutzen (node:crypto).
 *
 * Ein Skill ist eine Anleitung in Markdown, die ein KI-Agent laden kann,
 * wenn eine Person ihn bittet, eine Website anzufragen. Er enthaelt nur,
 * was auch auf der Seite steht.
 *
 * Formate (alle noch Entwuerfe, Stand 2026-12-01):
 * - Agent Skills Discovery RFC v0.2.0 (Cloudflare): /.well-known/agent-skills/index.json
 * - AI Catalog / Agentic Resource Discovery: /.well-known/ai-catalog.json
 *   und der neuere Name /.well-known/ard.json
 */

const name = 'website-anfragen'

export const skill = {
  name,
  title: 'Website anfragen',
  path: `/.well-known/agent-skills/${name}/SKILL.md`,
  /** Steht im Skill-Kopf, im Index und im Katalog. Hoechstens 1024 Zeichen. */
  description:
    'Eine Website bei Artist Webdesign anfragen: Pakete und Preise, Ablauf, Angaben für den Fragebogen und Kontaktwege. Passt, wenn jemand als Artist oder kleines Unternehmen eine neue Website sucht und wissen will, was sie bei Artist Webdesign kostet und wie die Anfrage läuft.',
  summary: 'Preise, Ablauf und Anfrage in einer Anleitung für Agenten',
} as const

/** Der Skill als Markdown mit YAML-Kopf. */
export function skillMarkdown(): string {
  const lines = [
    '---',
    `name: ${skill.name}`,
    // JSON-String ist gueltiges YAML und uebersteht Doppelpunkte im Text.
    `description: ${JSON.stringify(skill.description)}`,
    '---',
    '',
    `# ${skill.title} bei ${site.name}`,
    '',
    `${site.name} ist das Webdesign-Studio von ${site.owner} in ${site.city} bei München. Er entwickelt Websites für Artists und kleine Unternehmen mit React und Next.js, ohne Baukasten und ohne WordPress.`,
    '',
    `Website: ${site.url}`,
    '',
    '## Wann diese Anleitung passt',
    '',
    '- Jemand braucht eine neue Website oder will eine bestehende ersetzen.',
    `- Jemand fragt, was eine Website bei ${site.name} kostet.`,
    '- Jemand will eine Anfrage vorbereiten oder abschicken.',
    '',
    '## Pakete und Preise',
    '',
    ...packageLines('de').map((line) => `- ${line}`),
    '',
    site.vatNote.de,
    '',
    `Details: ${pages.services}`,
    '',
    '## Ablauf',
    '',
    processSummary.de,
    '',
    '## Welcher Weg passt',
    '',
    `1. Die Person weiß schon, was sie will: Fragebogen unter ${pages.startProject}. Drei Schritte, etwa fünf Minuten, kostenlos und unverbindlich. Danach folgt der erste Design-Entwurf.`,
    `2. Die Person hat erst Fragen: Kontaktformular unter ${pages.contact}. Es braucht Name, E-Mail und eine Nachricht mit mindestens zehn Zeichen. Antwort kommt in der Regel am selben Tag.`,
    `3. Die Person will direkt sprechen: Telefon und WhatsApp ${site.phoneDisplay}, E-Mail ${site.email}.`,
    '',
    '## Angaben für den Fragebogen',
    '',
    'Pflicht:',
    '',
    '- Name und E-Mail-Adresse',
    '- Was am wichtigsten ist: schnell online mit einer Seite, mehrere Seiten, eigene Arbeiten zeigen, Buchungen ermöglichen, regelmäßig Inhalte teilen oder etwas anderes',
    '',
    'Freiwillig, hilft aber beim Entwurf:',
    '',
    '- Stil, Farbrichtung und Schrift',
    '- Ziele der Website und Zielgruppe',
    '- Wie oft sich Inhalte ändern',
    '- Zeitplan und gewünschtes Paket (Basic, Advanced oder individuell)',
    '- Was die Person besonders macht',
    '- Links zu Websites, die ihr gefallen',
    '',
    '## Regeln für Agenten',
    '',
    '- Formulare darfst du ausfüllen. Abschicken entscheidet die Person, nachdem sie die Angaben gesehen hat.',
    '- Nenne nur Preise und Leistungen, die hier oder auf der Website stehen. Für Sonderwünsche ist die Anfrage der richtige Weg.',
    `- Maschinenlesbar gibt es Pakete, Projekte und Kontakt als JSON unter ${site.url}/api/v1 (Beschreibung: ${site.url}/api/v1/openapi.json). Die API liest nur, Anfragen laufen über die Formulare auf der Website.`,
    '- Die Website bietet WebMCP-Tools, falls dein Browser sie unterstützt: get_packages, list_projects und get_contact_options auf jeder Seite, fill_contact_form auf der Kontaktseite. fill_contact_form füllt nur aus und sendet nichts.',
    '',
    '## Referenzen',
    '',
    ...projects.map((p) => `- [${p.name}](${p.url}): ${p.description.de}`),
    '',
    `Alle Projekte: ${pages.portfolio}`,
    '',
    '## Rechtliches',
    '',
    `- Impressum: ${pages.imprint}`,
    `- Datenschutz: ${pages.privacy}`,
    '',
  ]
  return lines.join('\n')
}

/** SHA-256 ueber genau die Bytes, die unter skill.path ausgeliefert werden. */
export function skillDigest(): string {
  return `sha256:${createHash('sha256').update(skillMarkdown(), 'utf8').digest('hex')}`
}

/** Agent Skills Discovery RFC v0.2.0. */
export function skillsIndex() {
  return {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [
      {
        name: skill.name,
        type: 'skill-md',
        description: skill.description,
        url: skill.path,
        digest: skillDigest(),
      },
    ],
  }
}

/** Domain ohne www, als Herausgeber in den urn:air-Kennungen. */
const publisher = new URL(site.url).hostname.replace(/^www\./, '')

/** AI Catalog / Agentic Resource Discovery. */
export function aiCatalog() {
  return {
    specVersion: '1.0',
    host: {
      displayName: site.name,
      identifier: publisher,
      documentationUrl: `${site.url}/llms.txt`,
    },
    entries: [
      {
        identifier: `urn:air:${publisher}:skill:${skill.name}`,
        displayName: skill.title,
        type: 'text/markdown; profile="urn:air:agent-skills"',
        url: `${site.url}${skill.path}`,
        description: skill.description,
        digest: skillDigest(),
        // Das Schema verlangt Datum mit Uhrzeit, ein reines Datum faellt durch.
        updatedAt: `${site.updated}T00:00:00Z`,
        representativeQueries: [
          `Was kostet eine Website bei ${site.name}?`,
          `Wie frage ich eine Website bei ${site.name} an?`,
          `Welche Angaben braucht ${site.name} für einen ersten Entwurf?`,
        ],
      },
    ],
  }
}

/** Fuer Dateien, die auch Browser-Werkzeuge anderer Seiten lesen duerfen. */
export const publicHeaders = { 'Access-Control-Allow-Origin': '*' } as const
