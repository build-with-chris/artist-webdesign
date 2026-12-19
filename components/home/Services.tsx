'use client'

import { Section, SectionHeader } from '../ui/Section'
import { ButtonLink } from '../ui/Button'

export default function Services({ language }: { language: 'de' | 'en' }) {
  const t = {
    de: {
      eyebrow: 'Leistungen',
      title: 'Drei Dinge, auf die du dich verlassen kannst',
      lead: 'Kein Baukasten, keine Vorlage von der Stange. Jede Seite entsteht als eigener Code, damit sie genau das kann, was du brauchst.',
      link: 'Alle Leistungen und Preise',
      items: [
        {
          title: 'Design, das zu dir passt',
          text: 'Deine Website wird von Grund auf für dich entworfen. Stil, Farben und Schrift stimmen wir vorher gemeinsam ab.',
          points: ['Eigenes Design statt Template', 'Auf deine Zielgruppe zugeschnitten', 'Später erweiterbar'],
        },
        {
          title: 'In ein bis drei Wochen online',
          text: 'Du bekommst von Anfang an eine klare Timeline und siehst Zwischenstände, statt wochenlang zu warten.',
          points: ['Feste Termine ab Tag eins', 'Regelmäßige Zwischenstände', 'Pünktlicher Launch'],
        },
        {
          title: 'Betreuung nach dem Launch',
          text: 'Neue Bilder, ein neuer Termin, ein geänderter Text: Du sagst Bescheid, ich setze es um.',
          points: ['Änderungen innerhalb von 24 Stunden', 'Technische Wartung und Updates', 'Hosting und SSL inklusive'],
        },
      ],
    },
    en: {
      eyebrow: 'Services',
      title: 'Three things you can count on',
      lead: 'No page builder, no off-the-shelf template. Every site is written as its own code so it does exactly what you need.',
      link: 'All services and prices',
      items: [
        {
          title: 'Design that fits you',
          text: 'Your website is designed for you from scratch. We agree on style, colours and type beforehand.',
          points: ['Custom design, no template', 'Tailored to your audience', 'Room to grow later'],
        },
        {
          title: 'Online in one to three weeks',
          text: 'You get a clear timeline from the start and see progress instead of waiting for weeks.',
          points: ['Fixed dates from day one', 'Regular progress updates', 'On-time launch'],
        },
        {
          title: 'Support after launch',
          text: 'New photos, a new date, a changed text: you let me know and I take care of it.',
          points: ['Changes within 24 hours', 'Technical maintenance and updates', 'Hosting and SSL included'],
        },
      ],
    },
  }[language]

  return (
    <Section id="leistungen">
      <SectionHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      {/* Drei Zeilen statt drei Karten. Die Ziffer zaehlt mit, weil die
          Ueberschrift drei Dinge ankuendigt. Die kleinen Ringe vor den
          Stichpunkten sind das Rad, mit dem ich auf der Buehne stehe. */}
      <ol className="mt-14 border-t border-line-strong">
        {t.items.map((item, idx) => (
          <li
            key={item.title}
            className="grid gap-x-10 gap-y-4 border-b border-line-strong py-9 md:grid-cols-12 md:py-11"
          >
            <span
              aria-hidden
              className="font-display text-[2.6rem] italic leading-none text-brand md:col-span-1"
            >
              {idx + 1}
            </span>
            <h3 className="font-display text-display-sm font-normal md:col-span-4 md:pr-6">
              {item.title}
            </h3>
            <p className="text-ink-secondary md:col-span-4">{item.text}</p>
            <ul className="space-y-2 text-[0.92rem] text-ink-secondary md:col-span-3">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 leading-snug">
                  <span
                    aria-hidden
                    className="mt-[0.4em] h-[0.5rem] w-[0.5rem] shrink-0 rounded-full border-[1.5px] border-brand"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <ButtonLink href="/services" variant="secondary" size="lg" arrow>
          {t.link}
        </ButtonLink>
      </div>
    </Section>
  )
}
