'use client'
import { useLanguage } from '@/components/LanguageProvider'
import PageHeader from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { site } from '@/lib/site'

/**
 * Impressum fuer das angemeldete Gewerbe.
 *
 * Grundlage ist seit Mai 2024 § 5 DDG, das alte TMG gilt nicht mehr.
 * Eine Umsatzsteuer-Identifikationsnummer muss hier stehen, sobald es eine
 * gibt. Die Steuernummer ist keine Pflichtangabe. Als Kleinunternehmer nach
 * § 19 UStG wird keine Umsatzsteuer berechnet.
 */
export default function ImprintPage() {
  const { language } = useLanguage()

  const address = `${site.owner}\n${site.name}\n${site.street}\n${site.postalCode} ${site.city}`

  const content = {
    de: {
      title: 'Impressum',
      sections: [
        { title: 'Angaben gemäß § 5 DDG', body: address },
        {
          title: 'Kontakt',
          body: `Telefon: ${site.phoneDisplay}\nE-Mail: ${site.email}`,
        },
        {
          title: 'Umsatzsteuer',
          body: 'Kleinunternehmer nach § 19 UStG. Es wird keine Umsatzsteuer berechnet und ausgewiesen.',
        },
        {
          title: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
          body: `${site.owner}, Anschrift wie oben`,
        },
      ],
    },
    en: {
      title: 'Imprint',
      sections: [
        { title: 'Information according to § 5 DDG', body: address },
        {
          title: 'Contact',
          body: `Phone: ${site.phoneDisplay}\nEmail: ${site.email}`,
        },
        {
          title: 'VAT',
          body: 'Small business under § 19 UStG (German VAT Act). No VAT is charged or shown.',
        },
        {
          title: 'Responsible for content according to § 18 (2) MStV',
          body: `${site.owner}, address as above`,
        },
      ],
    },
  }[language]

  return (
    <>
      <PageHeader title={content.title} />

      <Section>
        <div className="max-w-prose space-y-10">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 text-display-sm font-semibold text-ink">{section.title}</h2>
              <p className="whitespace-pre-line leading-relaxed text-ink-secondary">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </Section>
    </>
  )
}
