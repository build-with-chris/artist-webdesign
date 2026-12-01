import type { Metadata, Viewport } from 'next'
import { Fraunces, Karla } from 'next/font/google'
import './globals.css'
import ClientLayout from '@/components/ClientLayout'
import JsonLd from '@/components/JsonLd'
import { site } from '@/lib/site'
import { siteGraph } from '@/lib/seo'

// Karla traegt Fliesstext und Bedienelemente. Humanistisch geschnitten,
// mit eigenen Buchstabenformen statt der ueblichen Standardgrotesk.
const karla = Karla({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

// Fraunces setzt die Ueberschriften. Die SOFT-Achse rundet die Serifen
// ab, das nimmt den Zeilen die Haerte.
const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  axes: ['SOFT', 'opsz'],
})

const homeTitle = 'Webdesign für Artists und kleine Unternehmen | Artist Webdesign'
const homeDescription =
  'Websites für Artists und kleine Unternehmen, programmiert statt Baukasten. Onepager ab 500 €, Entwurf für 40 €. Persönlich betreut aus Finsing bei München.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s | ${site.name}`,
  },
  description: homeDescription,
  applicationName: site.name,
  authors: [{ name: site.owner, url: '/about' }],
  creator: site.owner,
  publisher: site.name,
  // Die englische Fassung ist nur ein Umschalter auf derselben Adresse,
  // deshalb gibt es bewusst keine hreflang-Angaben.
  alternates: { canonical: '/', types: { 'text/markdown': '/index.md' } },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: '/',
    siteName: site.name,
    title: homeTitle,
    description: homeDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description: homeDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
}

export const viewport: Viewport = {
  themeColor: '#f6f2ec',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: Die Seite scrollt per CSS weich. Ohne diesen
    // Hinweis scrollt Next.js beim Seitenwechsel ebenfalls weich und landet
    // dann mitten auf der neuen Seite statt oben.
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${karla.variable} ${fraunces.variable}`}
    >
      <body className="bg-surface font-sans text-ink antialiased">
        <JsonLd data={siteGraph()} />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
