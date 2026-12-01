import { site } from '@/lib/site'
import { draftOffer, packages } from '@/lib/packages'
import { projects } from '@/lib/projects'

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
    'Ablauf: Kennenlernen per Mail, WhatsApp oder Telefon. Danach ein Fragebogen zu Stil, Farben, Schrift und Zielen. Vor der Entscheidung für ein Paket gibt es einen ersten Design-Entwurf. In der Regel ist die Seite ein bis drei Wochen nach Eingang von Texten und Bildern online. Änderungen im Rahmen der Pflege werden innerhalb von 24 Stunden umgesetzt.',
    '',
    '## Preise',
    '',
    ...packages.map(
      (pkg) =>
        `- ${pkg.name}: ${pkg.price.de}${pkg.cadence ? ` ${pkg.cadence.de}` : ''}. ${pkg.tagline.de} Enthalten: ${pkg.features.map((f) => f.de).join('; ')}.`
    ),
    `- Design-Entwurf: ${draftOffer.price.de}. Wird bei Buchung eines Pakets voll angerechnet. Keine Verpflichtung zur Zusammenarbeit.`,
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
