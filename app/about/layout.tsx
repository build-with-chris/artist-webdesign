import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, pageMetadata, profilePage } from '@/lib/seo'

const path = '/about'

export const metadata: Metadata = pageMetadata({
  title: 'Über mich: Christoph Hermann',
  description:
    'Ich bin Chris, Cyr Wheel Artist und Webentwickler aus Finsing bei München. Warum ich zuerst zuhöre und was das für deine Website bedeutet.',
  path,
})

// Die strukturierten Daten stehen hinter dem Inhalt. Als erstes Element
// wuerden sie Next.js beim Seitenwechsel das Hochscrollen verderben, weil
// ein unsichtbares Skript immer als "schon sichtbar" gilt.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={breadcrumb('Über mich', path)} />
      <JsonLd data={profilePage()} />
    </>
  )
}
