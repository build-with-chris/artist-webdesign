'use client'

import Ring from './ui/Ring'
import { ButtonLink } from './ui/Button'
import { carePlans, careRules, websitePackages } from '@/lib/packages'
import { site } from '@/lib/site'

interface PricingCardsProps {
  language: 'de' | 'en'
  /**
   * compact ist die Fassung fuer die Startseite: ohne Aufruf je Karte und
   * bei Hosting und Pflege nur Name, Preis und wofuer die Stufe gedacht ist.
   */
  variant?: 'full' | 'compact'
}

export default function PricingCards({ language, variant = 'full' }: PricingCardsProps) {
  const label = {
    de: {
      popular: 'Meist gewählt',
      cta: 'Dieses Paket anfragen',
      careEyebrow: 'Bei jedem Paket',
      careTitle: 'Hosting und Pflege',
      careLead: 'Zu jeder Website gehört eine der drei Stufen. Du entscheidest, wie viel Betreuung du brauchst.',
      recommended: 'Meine Empfehlung',
    },
    en: {
      popular: 'Most chosen',
      cta: 'Request this package',
      careEyebrow: 'With every package',
      careTitle: 'Hosting and maintenance',
      careLead: 'Every website comes with one of the three plans. You decide how much support you need.',
      recommended: 'My recommendation',
    },
  }[language]

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {websitePackages.map((pkg) => (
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
            {pkg.featured ? (
              <p className="mb-1 font-display text-base italic leading-6 text-brand">
                {label.popular}
              </p>
            ) : (
              <span aria-hidden className="mb-1 hidden h-6 md:block" />
            )}

            <h3 className="font-display text-display-sm font-normal">{pkg.name[language]}</h3>

            <p className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-[2.9rem] leading-none">{pkg.price[language]}</span>
              {pkg.compare && (
                <span className="text-sm text-ink-muted line-through">{pkg.compare[language]}</span>
              )}
            </p>

            <p className="mt-4 leading-relaxed text-ink-secondary">
              {pkg.tagline[language]}
            </p>

            <ul className="mt-7 grid flex-1 content-start gap-x-8 gap-y-3 border-t border-line-subtle pt-7 lg:grid-cols-2">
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

            {variant === 'full' && (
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

      {/* Hosting und Pflege als ein Feld mit drei Spalten statt als drei
          weitere Karten: Es ist ein Teil jeder Website und steht nicht
          gleichrangig neben den Paketen. */}
      <div className="mt-5 overflow-hidden rounded-lg border border-line-strong bg-surface-raised">
        <div className="p-7 sm:p-8 md:px-6 lg:px-8">
          <p className="mb-1 font-display text-base italic leading-6 text-ink-muted">
            {label.careEyebrow}
          </p>
          <h3 className="font-display text-display-sm font-normal">{label.careTitle}</h3>
          <p className="mt-3 max-w-prose leading-relaxed text-ink-secondary">{label.careLead}</p>
        </div>

        <div className="grid divide-y divide-line-subtle border-t border-line-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
          {carePlans.map((plan) => (
            <div
              key={plan.id}
              className={`p-7 sm:p-8 md:px-6 lg:px-8 ${plan.featured ? 'bg-brand-wash' : ''}`}
            >
              {plan.featured ? (
                <p className="mb-1 font-display text-base italic leading-6 text-brand">
                  {label.recommended}
                </p>
              ) : (
                <span aria-hidden className="mb-1 hidden h-6 md:block" />
              )}

              <h4 className="font-display text-xl font-normal leading-snug">{plan.name[language]}</h4>

              <p className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-[2.1rem] leading-none">{plan.price[language]}</span>
                {plan.cadence && (
                  <span className="text-sm text-ink-muted">{plan.cadence[language]}</span>
                )}
              </p>

              {/* Feste Zeilenzahl, damit die Punkte darunter in allen drei
                  Spalten auf derselben Hoehe anfangen. */}
              <p className="mt-3 leading-relaxed text-ink-secondary md:min-h-[3lh] lg:min-h-[2lh]">
                {plan.tagline[language]}
              </p>

              {variant === 'full' && (
                <ul className="mt-5 space-y-3 text-[0.92rem] text-ink-secondary">
                  {plan.features.map((feature) => (
                    <li key={feature.de} className="flex items-start gap-2.5 leading-snug">
                      <Ring />
                      {feature[language]}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {variant === 'full' && (
          <ul className="grid gap-y-6 border-t border-line-subtle py-7 text-[0.92rem] sm:grid-cols-2 sm:py-8 md:grid-cols-3">
            {careRules.map((rule) => (
              <li key={rule.title.de} className="px-7 sm:px-8 md:px-6 lg:px-8">
                <p className="font-semibold text-ink">{rule.title[language]}</p>
                <p className="mt-1 leading-relaxed text-ink-secondary">{rule.text[language]}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-6 text-center text-sm text-ink-muted">{site.vatNote[language]}</p>
    </>
  )
}
