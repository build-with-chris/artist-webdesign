'use client'

import Ring from './ui/Ring'
import { ButtonLink } from './ui/Button'
import { packages } from '@/lib/packages'
import { site } from '@/lib/site'

interface PricingCardsProps {
  language: 'de' | 'en'
  /** compact laesst den Aufruf je Karte weg, etwa auf der Startseite. */
  variant?: 'full' | 'compact'
}

export default function PricingCards({ language, variant = 'full' }: PricingCardsProps) {
  const label = {
    de: { popular: 'Meist gewählt', cta: 'Dieses Paket anfragen', addon: 'Bei jedem Paket' },
    en: { popular: 'Most chosen', cta: 'Request this package', addon: 'With every package' },
  }[language]

  return (
    <>
      <div className="grid gap-5 md:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={[
              'relative flex flex-col rounded-lg border p-7 sm:p-8',
              pkg.featured
                ? 'border-brand bg-surface-raised shadow-lifted'
                : 'border-line-strong bg-surface-raised',
            ].join(' ')}
          >
            {/* Die Zeile ueber dem Namen: kursiv wie die Abschnittskoepfe
                statt als Etikett am Kartenrand. Karten ohne Zeile halten
                den Platz frei, solange sie nebeneinander stehen. */}
            {pkg.featured || pkg.addon ? (
              <p
                className={`mb-1 font-display text-base italic leading-6 ${
                  pkg.featured ? 'text-brand' : 'text-ink-muted'
                }`}
              >
                {pkg.featured ? label.popular : label.addon}
              </p>
            ) : (
              <span aria-hidden className="mb-1 hidden h-6 md:block" />
            )}

            <h3 className="font-display text-display-sm font-normal">{pkg.name}</h3>

            <p className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-[2.9rem] leading-none">{pkg.price[language]}</span>
              {pkg.cadence && (
                <span className="text-sm text-ink-muted">{pkg.cadence[language]}</span>
              )}
              {pkg.compare && (
                <span className="text-sm text-ink-muted line-through">{pkg.compare[language]}</span>
              )}
            </p>

            <p className="mt-4 leading-relaxed text-ink-secondary">
              {pkg.tagline[language]}
            </p>

            <ul className="mt-7 flex-1 space-y-3 border-t border-line-subtle pt-7">
              {pkg.features.map((feature) => (
                <li
                  key={feature.de}
                  className="flex items-start gap-2.5 leading-snug text-ink-secondary"
                >
                  <Ring className={pkg.featured ? '' : 'opacity-70'} />
                  {feature[language]}
                </li>
              ))}
            </ul>

            {variant === 'full' && !pkg.addon && (
              <ButtonLink
                href={`/start-project?paket=${pkg.id}`}
                variant={pkg.featured ? 'primary' : 'secondary'}
                size="lg"
                arrow
                className="mt-8 w-full"
              >
                {label.cta}
              </ButtonLink>
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink-muted">{site.vatNote[language]}</p>
    </>
  )
}
