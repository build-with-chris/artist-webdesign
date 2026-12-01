import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, pageMetadata } from '@/lib/seo'

const path = '/process'

export const metadata: Metadata = pageMetadata({
  title: 'Ablauf: In sieben Schritten zur Website',
  description:
    'Vom ersten Gespräch über Fragebogen und Design-Entwurf bis zum Launch. Du weißt in jedem Schritt, was als Nächstes kommt und was du dafür brauchst.',
  path,
})

// Die strukturierten Daten stehen hinter dem Inhalt. Als erstes Element
// wuerden sie Next.js beim Seitenwechsel das Hochscrollen verderben, weil
// ein unsichtbares Skript immer als "schon sichtbar" gilt.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={breadcrumb('Ablauf', path)} />
    </>
  )
}
