'use client'

import { useLanguage } from '@/components/LanguageProvider'
import PageHeader from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import ProjectCard from '@/components/ProjectCard'
import MobileShowcase from '@/components/MobileShowcase'
import { ButtonLink } from '@/components/ui/Button'
import { projects } from '@/lib/projects'

export default function PortfolioPage() {
  const { language } = useLanguage()

  const t = {
    de: {
      eyebrow: 'Projekte',
      title: 'Websites, die ich gebaut habe',
      lead: 'Für Artists, eine Artistenagentur, eine Event-Location, einen Verein und eine Fotografin. Alle Links führen auf die echten Seiten.',
      cta: 'Eigenes Projekt starten',
      count: (n: number) => `${n} veröffentlichte Projekte`,
    },
    en: {
      eyebrow: 'Work',
      title: 'Websites I have built',
      lead: 'For artists, an artist agency, an event venue, an association and a photographer. Every link leads to the real site.',
      cta: 'Start your own project',
      count: (n: number) => `${n} published projects`,
    },
  }[language]

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead}>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <ButtonLink href="/start-project" size="lg" arrow>
            {t.cta}
          </ButtonLink>
          <span className="text-sm text-ink-muted">{t.count(projects.length)}</span>
        </div>
      </PageHeader>

      <Section>
        {/* Zwei Spalten, die rechte um ein Stueck nach unten versetzt. So
            liest sich die Seite als Folge von Arbeiten und nicht als
            Kachelwand. Der Versatz ist ein translate, deshalb haelt das
            Polster unten den Platz frei. */}
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 md:gap-x-14 md:gap-y-20 md:pb-24">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.name}
              project={project}
              language={language}
              priority={idx < 2}
              className={idx % 2 === 1 ? 'md:translate-y-24' : ''}
            />
          ))}
        </div>
      </Section>

      <MobileShowcase language={language} />
    </>
  )
}
