import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, pageMetadata, portfolioList } from '@/lib/seo'

const path = '/portfolio'

export const metadata: Metadata = pageMetadata({
  title: 'Projekte: Websites für Artists und Locations',
  description:
    'Websites für Artists, eine Artistenagentur, eine Event-Location, einen Verein und eine Fotografin. Alle Projekte sind online und verlinkt.',
  path,
})

// Die strukturierten Daten stehen hinter dem Inhalt. Als erstes Element
// wuerden sie Next.js beim Seitenwechsel das Hochscrollen verderben, weil
// ein unsichtbares Skript immer als "schon sichtbar" gilt.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={breadcrumb('Projekte', path)} />
      <JsonLd data={portfolioList()} />
    </>
  )
}
