import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, pageMetadata } from '@/lib/seo'

const path = '/imprint'

export const metadata: Metadata = pageMetadata({
  title: 'Impressum',
  description:
    'Impressum von Artist Webdesign, Christoph Hermann, Finsing. Angaben nach § 5 DDG.',
  path,
})

// Die strukturierten Daten stehen hinter dem Inhalt. Als erstes Element
// wuerden sie Next.js beim Seitenwechsel das Hochscrollen verderben, weil
// ein unsichtbares Skript immer als "schon sichtbar" gilt.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={breadcrumb('Impressum', path)} />
    </>
  )
}
