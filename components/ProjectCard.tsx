'use client'

import Image from 'next/image'
import Icon from './ui/Icon'
import type { Project } from '@/lib/projects'

interface ProjectCardProps {
  project: Project
  language: 'de' | 'en'
  priority?: boolean
  sizes?: string
  /**
   * lead legt Bild und Text auf breiten Schirmen nebeneinander und gibt
   * dem Bild mehr Platz. Gedacht fuer das erste Projekt einer Reihe.
   */
  variant?: 'default' | 'lead'
  className?: string
}

/** Zeigt nur die Domain, ohne Protokoll und ohne www. */
function displayDomain(project: Project) {
  return (
    project.domain ??
    project.url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
  )
}

/**
 * Ein veroeffentlichtes Projekt.
 *
 * Kein Kasten um Bild und Text: Der Screenshot steht frei auf der Flaeche
 * und der Text darunter wie eine Bildunterschrift. Vorher sass jedes
 * Projekt in derselben Karte mit Fensterknoepfen und Technik-Etiketten,
 * dadurch sahen alle gleich aus, obwohl die Seiten es nicht sind.
 *
 * Ueber dem Namen steht, wer der Kunde ist. Beim Hover zieht sich ein
 * Strich in der Hausfarbe der Kundenseite unter dem Bild auf.
 */
export default function ProjectCard({
  project,
  language,
  priority = false,
  sizes = '(min-width: 640px) 50vw, 100vw',
  variant = 'default',
  className = '',
}: ProjectCardProps) {
  const lead = variant === 'lead'

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`project-card group ${
        lead ? 'grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-center' : 'flex flex-col'
      } ${className}`}
      style={{ '--accent': project.accent } as React.CSSProperties}
    >
      <div className={`project-shot ${lead ? 'lg:col-span-7' : ''}`}>
        <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-line-strong bg-surface-sunk">
          <Image
            src={project.image}
            alt={project.alt[language]}
            fill
            sizes={lead ? '(min-width: 1024px) 58vw, 100vw' : sizes}
            priority={priority}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
      </div>

      <div className={lead ? 'lg:col-span-5' : 'mt-6'}>
        <p className="font-display text-base italic leading-snug text-ink-secondary">
          {project.kind[language]}
        </p>
        <h3
          className={`mt-1.5 font-display font-normal ${
            lead ? 'text-display-md' : 'text-display-sm'
          }`}
        >
          {project.name}
        </h3>
        <p className={`mt-3 text-ink-secondary ${lead ? 'max-w-md text-lead' : 'max-w-md leading-relaxed'}`}>
          {project.description[language]}
        </p>

        <span className="mt-5 inline-flex items-center gap-1.5 border-b border-line-strong pb-0.5 text-sm font-medium text-ink transition-colors duration-300 group-hover:border-brand group-hover:text-brand">
          {displayDomain(project)}
          <Icon
            name="arrow-up-right"
            size={15}
            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </a>
  )
}
