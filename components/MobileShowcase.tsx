'use client'

import Image from 'next/image'
import { Eyebrow } from './ui/Section'
import { projects } from '@/lib/projects'

/**
 * Die Handy-Ansichten aller Projekte nebeneinander.
 *
 * Auf der Startseite steht das Versprechen "Für das Handy gebaut, nicht
 * angepasst". Dieser Abschnitt belegt es, statt es nur zu behaupten. Die
 * Geraeterahmen sind mit CSS gezeichnet, dafuer braucht es keine Bilder.
 */
export default function MobileShowcase({ language }: { language: 'de' | 'en' }) {
  const t = {
    de: {
      eyebrow: 'Auf dem Handy',
      title: 'Dieselben Seiten in der Hosentasche',
      lead: 'Die meisten Besucher kommen vom Telefon. Deshalb entsteht jedes Layout dort zuerst und wächst dann nach oben, statt nachträglich zusammengeschoben zu werden.',
    },
    en: {
      eyebrow: 'On mobile',
      title: 'The same sites in your pocket',
      lead: 'Most visitors arrive on a phone. So every layout starts there and grows upwards, instead of being squeezed together afterwards.',
    },
  }[language]

  return (
    <section className="grain relative overflow-hidden border-t border-line-subtle bg-surface-sunk py-20 md:py-28">
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="font-display text-display-md font-normal">{t.title}</h2>
          <p className="mt-5 max-w-prose text-lead text-ink-secondary">{t.lead}</p>
        </div>
      </div>

      {/* Acht Geraete passen in keine Zeile. Mit Maus laufen sie als Band
          durch und halten beim Hover an, auf dem Handy wischt man selbst
          (siehe .phone-band in globals.css). */}
      <div className="marquee phone-band mt-14">
        <div className="marquee-track">
          <PhoneList language={language} />
          <PhoneList language={language} duplicate />
        </div>
      </div>
    </section>
  )
}

function PhoneList({
  language,
  duplicate = false,
}: {
  language: 'de' | 'en'
  duplicate?: boolean
}) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`marquee-group ${duplicate ? 'marquee-duplicate' : ''}`}
    >
      {projects.map((project) => (
        <li key={project.name} className="w-[13rem] shrink-0 snap-start">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : undefined}
            className="group block"
          >
            <div className="relative aspect-[39/89] overflow-hidden rounded-[1.6rem] border-[6px] border-ink/80 bg-ink shadow-lifted transition-transform duration-300 ease-out group-hover:-translate-y-1">
              <Image
                src={project.mobileImage}
                alt={`${project.name} ${language === 'de' ? 'auf dem Handy' : 'on mobile'}`}
                fill
                sizes="13rem"
                className="object-cover object-top"
              />
            </div>
            <p className="mt-3.5 text-center text-sm font-medium text-ink-secondary transition-colors group-hover:text-brand">
              {project.name}
            </p>
          </a>
        </li>
      ))}
    </ul>
  )
}
