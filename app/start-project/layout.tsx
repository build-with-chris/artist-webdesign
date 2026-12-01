import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, pageMetadata } from '@/lib/seo'

const path = '/start-project'

export const metadata: Metadata = pageMetadata({
  title: 'Projekt anfragen: Fragebogen',
  description:
    'Wähle Stil, Farben und Schrift und beschreibe dein Projekt. Daraus entsteht dein Design-Entwurf für 40 €. Die Anfrage selbst ist kostenlos und unverbindlich.',
  path,
})

// Die strukturierten Daten stehen hinter dem Inhalt. Als erstes Element
// wuerden sie Next.js beim Seitenwechsel das Hochscrollen verderben, weil
// ein unsichtbares Skript immer als "schon sichtbar" gilt.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={breadcrumb('Projekt anfragen', path)} />
    </>
  )
}
