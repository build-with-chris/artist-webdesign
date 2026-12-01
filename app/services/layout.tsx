import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, pageMetadata } from '@/lib/seo'

const path = '/services'

export const metadata: Metadata = pageMetadata({
  title: 'Leistungen und Preise für deine Website',
  description:
    'Onepager für 500 €, mehrseitige Website für 900 €, Hosting und Pflege für 20 € im Monat mit Domain. Vorher ein Design-Entwurf für 40 €, der angerechnet wird.',
  path,
})

// Die strukturierten Daten stehen hinter dem Inhalt. Als erstes Element
// wuerden sie Next.js beim Seitenwechsel das Hochscrollen verderben, weil
// ein unsichtbares Skript immer als "schon sichtbar" gilt.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={breadcrumb('Leistungen und Preise', path)} />
    </>
  )
}
