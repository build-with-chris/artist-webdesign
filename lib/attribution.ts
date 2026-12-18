/**
 * Herkunft einer Anfrage: ueber welchen Link oder welche Anzeige jemand
 * auf die Seite gekommen ist.
 *
 * Die Seite setzt keine Cookies und laedt keine Tracker. Deshalb wird die
 * Herkunft nur einmal beim ersten Seitenaufruf gelesen und im Arbeitsspeicher
 * gehalten. Nichts davon landet in localStorage, sessionStorage oder einem
 * Cookie, und uebertragen wird es erst, wenn jemand ein Formular abschickt.
 *
 * Die Kehrseite: Laedt jemand die Seite neu oder oeffnet einen neuen Tab,
 * ist die Herkunft weg. Dann steht in der Mail "nicht bekannt". Das ist
 * gewollt, eine Zustimmungsabfrage waere der Preis fuer mehr.
 *
 * Gelesen wird:
 * - utm_source, utm_medium, utm_campaign, utm_content, utm_term aus dem Link
 * - ob eine Klick-Kennung einer Werbeplattform dranhaengt. Nur dass, nicht
 *   die Kennung selbst, denn die liesse sich einer Person zuordnen.
 * - der Rechnername der Seite, von der jemand kam (ohne Pfad)
 * - die erste aufgerufene Seite (ohne Parameter)
 */

export type Attribution = {
  source: string
  medium: string
  campaign: string
  content: string
  term: string
  /** Werbeplattform, deren Klick-Kennung im Link stand. */
  ad: '' | 'google' | 'meta' | 'microsoft'
  /** Rechnername der verweisenden Seite, leer bei Direktaufruf. */
  referrer: string
  /** Pfad der ersten aufgerufenen Seite. */
  landing: string
}

const MAX = 120

const AD_PARAMS = [
  ['gclid', 'google'],
  ['gbraid', 'google'],
  ['wbraid', 'google'],
  ['fbclid', 'meta'],
  ['msclkid', 'microsoft'],
] as const

let captured: Attribution | null = null

/**
 * Einmal beim ersten Laden aufrufen. Spaetere Aufrufe aendern nichts, damit
 * ein Seitenwechsel innerhalb der Website die Herkunft nicht ueberschreibt.
 */
export function captureAttribution(): void {
  if (captured || typeof window === 'undefined') return

  const params = new URLSearchParams(window.location.search)
  const param = (name: string) => (params.get(name) ?? '').trim().slice(0, MAX)

  let referrer = ''
  try {
    const host = document.referrer ? new URL(document.referrer).hostname : ''
    // Die eigene Seite ist keine Herkunft.
    if (host && host !== window.location.hostname) referrer = host.slice(0, MAX)
  } catch {
    // Unlesbarer Referrer: bleibt leer.
  }

  captured = {
    source: param('utm_source'),
    medium: param('utm_medium'),
    campaign: param('utm_campaign'),
    content: param('utm_content'),
    term: param('utm_term'),
    ad: AD_PARAMS.find(([name]) => params.has(name))?.[1] ?? '',
    referrer,
    landing: window.location.pathname.slice(0, MAX),
  }
}

/** Fuer den Formularversand. Vor dem ersten Laden gibt es nichts. */
export function getAttribution(): Attribution | null {
  return captured
}
