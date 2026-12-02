'use client'

import Image from 'next/image'
import { useLanguage } from '@/components/LanguageProvider'
import PageHeader from '@/components/ui/PageHeader'
import { Section, SectionHeader } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import Icon, { type IconName } from '@/components/ui/Icon'
import { site } from '@/lib/site'

/** Nur die Domain, wie in der Adresszeile. */
const artistDomain = site.artistSite.de.replace(/^https?:\/\//, '').replace(/\/$/, '')

export default function AboutPage() {
  const { language } = useLanguage()

  const t = {
    de: {
      eyebrow: 'Über mich',
      title: 'Artist, Zuhörer, Entwickler',
      lead: 'Ich baue Websites, weil ich weiß, wie es sich anfühlt, sich vor Publikum zu behaupten. Deine Seite ist deine Bühne.',
      cta: 'Projekt starten',
      contact: 'Direkt schreiben',

      stageEyebrow: 'Auf der Bühne',
      stageTitle: 'Ich stehe selbst im Rad',
      stageText: [
        'Ich bin Cyr Wheel Artist und Akrobat. Angefangen habe ich beim Turnen und beim Parkour, heute drehe ich mich im Rad.',
        'Ich trete regelmäßig im Pepe Dome im Münchner Ostpark auf und bin außerdem auf Messen, in Stadthallen und bei privaten Feiern unterwegs. Im Pepe Dome bin ich im Vorstand und gebe jede Woche einen Kurs.',
        'Wie ich mich selbst als Artist zeige, siehst du auf meiner eigenen Seite.',
      ],
      stageCardTitle: 'Chris · Cyr Wheel Artist',
      stageCardItems: [
        'Acts für Shows, Galas und Events',
        'Showreel und Galerie',
        'Kurse und Workshops im Pepe Dome',
      ],
      stageCta: 'Artistenseite ansehen',
      stageUrl: site.artistSite.de,
      stageAlt:
        'Chris im gestreiften Hemd waagerecht in der Luft, mit beiden Händen am Cyr Wheel, darunter Bühnennebel vor schwarzem Hintergrund',

      codeEyebrow: 'Warum ich code',
      codeTitle: 'Aus einem Gedanken wird etwas Klickbares',
      codeText: [
        'Seit November 2024 beschäftige ich mich täglich mindestens sechs Stunden mit Webentwicklung.',
        'Coden ist für mich das effizienteste Werkzeug für Ideen. Es gibt mir die Möglichkeit, Projekte eigenständig umzusetzen, ohne auf jemanden zu warten.',
        'Ich liebe es, wenn aus einem Gedanken in kurzer Zeit etwas Reales entsteht, das Menschen verstehen und benutzen.',
      ],
      codeAlt: 'Chris im dunklen Mantel vor einer Glasfassade, seitlich blickend',

      whyEyebrow: 'Zusammenarbeit',
      whyTitle: 'Warum mit mir arbeiten',
      points: [
        {
          icon: 'star' as IconName,
          title: 'Ich kenne die Bühne',
          text: 'Als Artist weiß ich, was zählt: ein Auftritt, der hängen bleibt. Deine Website ist deine digitale Bühne, ich sorge dafür, dass sie wirkt.',
        },
        {
          icon: 'chat' as IconName,
          title: 'Kurze Wege',
          text: 'WhatsApp, Mail oder Anruf, ganz wie du magst. Ich antworte schnell und unkompliziert. Keine Warteschleifen, keine Agentur dazwischen.',
        },
        {
          icon: 'palette' as IconName,
          title: 'Design zuerst',
          text: 'Deine Seite soll nicht nur funktionieren, sondern gut aussehen. Auf dem Telefon genauso wie auf dem großen Bildschirm.',
        },
      ],

      makerEyebrow: 'Neben dem Rechner',
      makerTitle: 'Von der Almhütte zur Web-App',
      makerText: [
        'Ich bin ein Macher, der Projekte liebt. Eine meiner liebsten Erfahrungen: Ich habe eine alte Almhütte abgebaut und wieder aufgebaut. Das Projekt ist auf Instagram unter @cabin.kingdom zu sehen.',
        'Dieselbe Sorgfalt steckt in meinen Websites. Sauber gebaut, ohne unnötige Teile, und so, dass es hält.',
        'Als Artist weiß ich, wie wichtig ein starker erster Eindruck ist. Deshalb baue ich Seiten, die schnell laden, gut aussehen und zeigen, was dich ausmacht.',
      ],
      makerAlt: 'Chris am Wasser im Gegenlicht, hält seinen Husky auf den Schultern',
    },
    en: {
      eyebrow: 'About me',
      title: 'Artist, listener, developer',
      lead: 'I build websites because I know how it feels to hold an audience. Your site is your stage.',
      cta: 'Start a project',
      contact: 'Write to me',

      stageEyebrow: 'On stage',
      stageTitle: 'I perform in the wheel myself',
      stageText: [
        'I am a Cyr Wheel artist and acrobat. I started out in gymnastics and parkour, today I spin in the wheel.',
        'I perform regularly at the Pepe Dome in Munich’s Ostpark and also at trade fairs, civic halls and private parties. At the Pepe Dome I sit on the board and teach a weekly class.',
        'You can see how I present myself as an artist on my own site.',
      ],
      stageCardTitle: 'Chris · Cyr Wheel Artist',
      stageCardItems: [
        'Acts for shows, galas and events',
        'Showreel and gallery',
        'Classes and workshops at the Pepe Dome',
      ],
      stageCta: 'Visit the artist site',
      stageUrl: site.artistSite.en,
      stageAlt:
        'Chris in a striped shirt stretched out horizontally in the air, holding the Cyr Wheel with both hands, stage fog below against a black background',

      codeEyebrow: 'Why I code',
      codeTitle: 'A thought turns into something you can click',
      codeText: [
        'Since November 2024 I have spent at least six hours a day on web development.',
        'Coding is the most efficient tool I have for ideas. It lets me carry out projects on my own without waiting for anyone.',
        'I love it when a thought becomes something real in a short time, something people understand and use.',
      ],
      codeAlt: 'Chris in a dark coat in front of a glass facade, looking to the side',

      whyEyebrow: 'Working together',
      whyTitle: 'Why work with me',
      points: [
        {
          icon: 'star' as IconName,
          title: 'I know the stage',
          text: 'As an artist I know what counts: a performance that sticks. Your website is your digital stage and I make sure it lands.',
        },
        {
          icon: 'chat' as IconName,
          title: 'Short paths',
          text: 'WhatsApp, email or a call, whatever suits you. I answer quickly and plainly. No queues, no agency in between.',
        },
        {
          icon: 'palette' as IconName,
          title: 'Design first',
          text: 'Your site should not only work but look good. On the phone just as much as on a large screen.',
        },
      ],

      makerEyebrow: 'Away from the screen',
      makerTitle: 'From an alpine cabin to a web app',
      makerText: [
        'I am a maker who loves projects. One of my favourites: I took an old alpine cabin apart and rebuilt it. You can see the project on Instagram at @cabin.kingdom.',
        'The same care goes into my websites. Built cleanly, without unnecessary parts, and made to last.',
        'As an artist I know how much a strong first impression matters. So I build sites that load fast, look good and show what sets you apart.',
      ],
      makerAlt: 'Chris by the water in backlight, holding his husky over his shoulders',
    },
  }[language]

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/start-project" size="lg" arrow>
            {t.cta}
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" size="lg">
            {t.contact}
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Auf der Buehne: die eigene Artistenseite. Steht ganz oben, weil
          Titel und Einleitung schon von der Buehne sprechen. */}
      <Section id="buehne">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <SectionHeader eyebrow={t.stageEyebrow} title={t.stageTitle} />
            <div className="mt-6 space-y-4 text-ink-secondary">
              {t.stageText.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <a
            href={t.stageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col overflow-hidden rounded-lg border border-line-subtle bg-surface-raised shadow-raised transition-all duration-300 ease-out hover:-translate-y-1 hover:border-line-strong hover:shadow-lifted"
          >
            {/* Fensterleiste wie bei den Projektkarten */}
            <div className="flex items-center gap-2 border-b border-line-subtle bg-surface-sunk px-4 py-3">
              <span aria-hidden className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-line-strong" />
                <span className="h-2 w-2 rounded-full bg-line-strong" />
                <span className="h-2 w-2 rounded-full bg-line-strong" />
              </span>
              <span className="ml-1 truncate rounded-full bg-surface-base px-2.5 py-0.5 text-xs text-ink-muted">
                {artistDomain}
              </span>
            </div>

            {/* Buehnenfoto aus der Galerie von cyrchris.space */}
            <div className="overflow-hidden">
              <Image
                src="/cyr-wheel-nebel.webp"
                alt={t.stageAlt}
                width={1200}
                height={800}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-7 md:p-8">
              <h3 className="font-display text-display-sm text-ink transition-colors group-hover:text-brand">
                {t.stageCardTitle}
              </h3>
              <ul className="mt-6 space-y-3">
                {t.stageCardItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-secondary">
                    <Icon name="check" size={20} className="mt-0.5 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-8 inline-flex items-center gap-1.5 font-semibold text-brand">
                {t.stageCta}
                <Icon
                  name="arrow-up-right"
                  size={18}
                  className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </a>
        </div>
      </Section>

      {/* Warum ich code */}
      <Section tone="sunk">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="order-2 overflow-hidden rounded-lg border border-line-subtle md:order-1">
            <Image
              src="/professional.webp"
              alt={t.codeAlt}
              width={864}
              height={1080}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="order-1 md:order-2">
            <SectionHeader eyebrow={t.codeEyebrow} title={t.codeTitle} />
            <div className="mt-6 space-y-4 text-ink-secondary">
              {t.codeText.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Warum mit mir arbeiten */}
      <Section>
        <SectionHeader eyebrow={t.whyEyebrow} title={t.whyTitle} align="center" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.points.map((point) => (
            <div
              key={point.title}
              className="rounded-lg border border-line-subtle bg-surface-raised p-7"
            >
              <span className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-md bg-brand-wash text-brand">
                <Icon name={point.icon} size={22} />
              </span>
              <h3 className="text-lg font-semibold tracking-tight">{point.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-secondary">{point.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Der private Teil */}
      <Section tone="sunk">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="overflow-hidden rounded-lg border border-line-subtle">
            <Image
              src="/personal.webp"
              alt={t.makerAlt}
              width={864}
              height={1080}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <SectionHeader eyebrow={t.makerEyebrow} title={t.makerTitle} />
            <div className="mt-6 space-y-4 text-ink-secondary">
              {t.makerText.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed">
                  {paragraph.split('@cabin.kingdom').map((part, idx, parts) => (
                    <span key={idx}>
                      {part}
                      {idx < parts.length - 1 && (
                        <a
                          href="https://instagram.com/cabin.kingdom"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand"
                        >
                          @cabin.kingdom
                        </a>
                      )}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
