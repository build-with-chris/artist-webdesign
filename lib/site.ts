/**
 * Zentrale Angaben zur Website. Wird von Metadaten, Sitemap, Footer,
 * Impressum, Datenschutz und den strukturierten Daten genutzt, damit eine
 * Aenderung reicht.
 */
export const site = {
  name: 'Artist Webdesign',
  /**
   * Produktivdomain. Die Seite laeuft unter www, die nackte Domain leitet
   * dorthin um. Canonical, Sitemap und robots.txt muessen deshalb auf www
   * zeigen, sonst zeigt jede Angabe auf eine Umleitung.
   * Ueber NEXT_PUBLIC_SITE_URL setzbar, etwa fuer eine Testumgebung.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.artist-webdesign.de',
  email: 'chris.hermann9397@gmail.com',
  phone: '+4915904891419',
  phoneDisplay: '+49 159 04891419',
  /** Oeffnet einen Chat mit dieser Nummer. wa.me will die Nummer ohne Plus. */
  whatsapp: 'https://wa.me/4915904891419',
  owner: 'Christoph Hermann',
  street: 'Kiebitzweg 12a',
  postalCode: '85464',
  city: 'Finsing',
  region: 'Bayern',
  country: 'DE',
  /**
   * Eigene Seite als Cyr Wheel Artist. Verlinkt auf der Ueber-mich-Seite
   * und in den strukturierten Daten als sameAs der Person.
   */
  artistSite: {
    de: 'https://cyrchris.space/',
    en: 'https://cyrchris.space/en/',
  },
  /** Letzte inhaltliche Aenderung. Landet in der Sitemap als lastmod. */
  updated: '2026-12-19',
  /**
   * Kleinunternehmer nach § 19 UStG: Es wird keine Umsatzsteuer berechnet,
   * die Preise sind Endpreise. Steht bei den Preisen, im Impressum, in den
   * FAQ und in der llms.txt.
   */
  vatNote: {
    de: 'Alle Preise sind Endpreise. Als Kleinunternehmer nach § 19 UStG berechne ich keine Umsatzsteuer.',
    en: 'All prices are final prices. As a small business under § 19 of the German VAT Act (UStG), I do not charge VAT.',
  },
} as const

export const routes = [
  '/',
  '/services',
  '/portfolio',
  '/process',
  '/about',
  '/start-project',
  '/contact',
  '/imprint',
  '/privacy',
] as const
