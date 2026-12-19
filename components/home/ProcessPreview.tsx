'use client'

import { Section, SectionHeader } from '../ui/Section'
import { ButtonLink } from '../ui/Button'

/**
 * Der Ablauf in vier Etappen. Die ausfuehrliche Fassung mit allen sieben
 * Schritten steht auf /process.
 */
export default function ProcessPreview({ language }: { language: 'de' | 'en' }) {
  const t = {
    de: {
      eyebrow: 'Ablauf',
      title: 'Von der ersten Nachricht bis zum Launch',
      lead: 'Du weißt immer, woran wir gerade sind und was als Nächstes von dir gebraucht wird.',
      link: 'Ablauf im Detail',
      steps: [
        { title: 'Kennenlernen', text: 'Kurzes Gespräch per Mail, WhatsApp oder Telefon. Ich höre zu und sage ehrlich, ob ich passe.' },
        { title: 'Fragebogen', text: 'Du wählst Stil, Farben, Schrift und Ziele. Das dauert etwa fünf Minuten.' },
        { title: 'Entwurf', text: 'Du bekommst einen ersten Design-Entwurf für 40 Euro. Erst danach entscheidest du.' },
        { title: 'Umsetzung und Launch', text: 'Ich baue die Seite, du siehst Zwischenstände. Danach geht sie live.' },
      ],
    },
    en: {
      eyebrow: 'Process',
      title: 'From first message to launch',
      lead: 'You always know where we stand and what is needed from you next.',
      link: 'The full process',
      steps: [
        { title: 'Getting to know each other', text: 'A short talk by email, WhatsApp or phone. I listen and say honestly whether I am a fit.' },
        { title: 'Questionnaire', text: 'You pick style, colours, type and goals. Takes about five minutes.' },
        { title: 'Draft', text: 'You get a first design draft for 40 euros. Only then do you decide.' },
        { title: 'Build and launch', text: 'I build the site, you see progress along the way. Then it goes live.' },
      ],
    },
  }[language]

  return (
    <Section id="ablauf">
      <SectionHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((step, idx) => (
          <li key={step.title} className="border-t border-line-strong pt-5">
            {/* Die Ziffer wiederholt nur die Position in der Liste. */}
            <span aria-hidden className="font-display text-[2.6rem] italic leading-none text-brand">
              {idx + 1}
            </span>
            <h3 className="mt-5 text-lg font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-secondary">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12">
        <ButtonLink href="/process" variant="secondary" size="lg" arrow>
          {t.link}
        </ButtonLink>
      </div>
    </Section>
  )
}
