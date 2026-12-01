import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, pageMetadata } from '@/lib/seo'

const path = '/contact'

export const metadata: Metadata = pageMetadata({
  title: 'Kontakt',
  description:
    'Schreib mir eine Nachricht, ruf an oder melde dich per WhatsApp. Antwort in der Regel am selben Tag.',
  path,
})

// Die strukturierten Daten stehen hinter dem Inhalt. Als erstes Element
// wuerden sie Next.js beim Seitenwechsel das Hochscrollen verderben, weil
// ein unsichtbares Skript immer als "schon sichtbar" gilt.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={breadcrumb('Kontakt', path)} />
    </>
  )
}
