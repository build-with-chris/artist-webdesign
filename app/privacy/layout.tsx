import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, pageMetadata } from '@/lib/seo'

const path = '/privacy'

export const metadata: Metadata = pageMetadata({
  title: 'Datenschutzerklärung',
  description:
    'Welche Daten diese Website verarbeitet, wofür und welche Rechte du hast. Keine Cookies, keine Analyse-Tools.',
  path,
})

// Die strukturierten Daten stehen hinter dem Inhalt. Als erstes Element
// wuerden sie Next.js beim Seitenwechsel das Hochscrollen verderben, weil
// ein unsichtbares Skript immer als "schon sichtbar" gilt.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={breadcrumb('Datenschutz', path)} />
    </>
  )
}
