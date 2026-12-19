'use client'

import Image from 'next/image'
import { projects, type Project } from '@/lib/projects'

/**
 * Laufband direkt unter dem Hero: alle Seiten, die schon online sind.
 *
 * In Ruhe stehen die Logos entsaettigt nebeneinander, damit die Reihe
 * ruhig bleibt. Beim Hover haelt das Band an, das Logo bekommt seine
 * eigenen Farben zurueck und ein Strich in der Hausfarbe der Kundenseite
 * zieht sich darunter auf. Jeder Eintrag fuehrt auf die echte Website.
 *
 * Unter jedem Logo steht, wer der Kunde ist. Drei der Seiten gehoeren zur
 * Pepe-Familie und tragen fast dasselbe Zeichen, ohne diese Zeile sind
 * Kuppel, Agentur und Kollektiv nicht auseinanderzuhalten.
 *
 * Das Band ist reines CSS (siehe .marquee in globals.css). Die Liste steht
 * zweimal im Markup, die zweite Fassung ist nur Fuellung fuer den Umlauf
 * und fuer Screenreader und Tastatur ausgeblendet.
 */
export default function ClientStrip({ language }: { language: 'de' | 'en' }) {
  const label = language === 'de' ? 'Bereits online für' : 'Already live for'

  return (
    <section className="border-b border-line-subtle bg-surface">
      <div className="mx-auto w-full max-w-6xl py-9 md:flex md:items-center md:gap-10 md:px-8 md:py-10">
        <p className="mb-6 shrink-0 px-5 font-display text-lg italic text-ink-secondary sm:px-8 md:mb-0 md:px-0">
          {label}
        </p>

        <div className="marquee min-w-0 flex-1">
          <div className="marquee-track">
            <StripList language={language} />
            <StripList language={language} duplicate />
          </div>
        </div>
      </div>
    </section>
  )
}

function StripList({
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
        <li key={project.name}>
          <StripItem project={project} language={language} hidden={duplicate} />
        </li>
      ))}
    </ul>
  )
}

function StripItem({
  project,
  language,
  hidden,
}: {
  project: Project
  language: 'de' | 'en'
  hidden: boolean
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      className="strip-item group"
      style={{ '--accent': project.accent } as React.CSSProperties}
    >
      <span className="flex h-14 items-center">
        {project.logo ? (
          <Image
            src={project.logo}
            alt={project.name}
            width={project.logoWidth}
            height={project.logoHeight}
            className="strip-logo w-auto"
            style={{ height: `${project.logoDisplayHeight}px` }}
          />
        ) : (
          <span className="strip-logo whitespace-nowrap font-display text-[1.55rem] italic leading-none text-ink">
            {project.name}
          </span>
        )}
      </span>
      <span className="strip-kind">{project.kind[language]}</span>
    </a>
  )
}
