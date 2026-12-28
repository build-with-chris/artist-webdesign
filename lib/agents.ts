import { site } from './site'
import { careRules, draftOffer, fullName, packages, type Package } from './packages'

/**
 * Texte fuer KI-Assistenten und Agenten: llms.txt, Agent Skill und die
 * WebMCP-Tools. Alles kommt aus denselben Quellen wie die Seite, damit
 * Preise und Ablauf ueberall gleich lauten.
 *
 * Laeuft auch im Browser (WebMCP), deshalb hier nichts, was nur auf dem
 * Server geht.
 */

export type Lang = 'de' | 'en'

const u = (path: string) => `${site.url}${path}`

/** Wofuer Inhalte genutzt werden duerfen. Steht in robots.txt und am Markdown. */
export const contentSignal = 'search=yes, ai-input=yes, ai-train=yes'

export const pages = {
  services: u('/services'),
  portfolio: u('/portfolio'),
  process: u('/process'),
  about: u('/about'),
  startProject: u('/start-project'),
  contact: u('/contact'),
  imprint: u('/imprint'),
  privacy: u('/privacy'),
} as const

export const processSummary: Record<Lang, string> = {
  de: 'Ablauf: Kennenlernen per Mail, WhatsApp oder Telefon. Danach ein Fragebogen zu Stil, Farben, Schrift und Zielen. Vor der Entscheidung für ein Paket gibt es einen ersten Design-Entwurf. In der Regel ist die Seite ein bis drei Wochen nach Eingang von Texten und Bildern online. Zu jeder Website gehört eine von drei Stufen für Hosting und Pflege. Sie legt fest, wie viele Änderungen im Monat enthalten sind und wie schnell sie umgesetzt werden.',
  en: 'Process: a first conversation by email, WhatsApp or phone. Then a questionnaire about style, colours, fonts and goals. Before choosing a package there is a first design draft. The site is usually online one to three weeks after texts and images arrive. Every website comes with one of three plans for hosting and maintenance. The plan sets how many changes a month are included and how quickly they are made.',
}

export const draftSummary: Record<Lang, string> = {
  de: `Design-Entwurf: ${draftOffer.price.de}. Wird bei Buchung eines Pakets voll angerechnet. Keine Verpflichtung zur Zusammenarbeit.`,
  en: `Design draft: ${draftOffer.price.en}. Fully credited when you book a package. No obligation to work together.`,
}

/** Die Regeln fuer Hosting und Pflege als eine Zeile. */
export const careSummary: Record<Lang, string> = {
  de: `Für jede Stufe von Hosting und Pflege gilt: ${careRules.map((r) => `${r.title.de}: ${r.text.de}`).join(' ')}`,
  en: `For every hosting and maintenance plan: ${careRules.map((r) => `${r.title.en}: ${r.text.en}`).join(' ')}`,
}

/** Ein Paket als eine Zeile: Name, Preis, Kurzbeschreibung, Inhalt. */
export function packageLine(pkg: Package, lang: Lang = 'de') {
  const cadence = pkg.cadence ? ` ${pkg.cadence[lang]}` : ''
  const included = lang === 'de' ? 'Enthalten' : 'Included'
  return `${fullName(pkg, lang)}: ${pkg.price[lang]}${cadence}. ${pkg.tagline[lang]} ${included}: ${pkg.features.map((f) => f[lang]).join('; ')}.`
}

export function packageLines(lang: Lang = 'de') {
  return [...packages.map((pkg) => packageLine(pkg, lang)), careSummary[lang], draftSummary[lang]]
}
