import type { Metadata } from 'next'
import { site } from './site'
import { draftOffer, fullName, packages } from './packages'
import { projects } from './projects'

/**
 * Metadaten und strukturierte Daten an einer Stelle.
 *
 * Suchmaschinen und KI-Suchen lesen die strukturierten Daten, um Fragen
 * wie "Was kostet eine Website bei Artist Webdesign?" direkt zu
 * beantworten. Deshalb stehen dort dieselben Preise und Projekte wie auf
 * der Seite, aus denselben Quellen.
 */

export const ids = {
  business: `${site.url}/#business`,
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
} as const

/**
 * Die Vorschaukarte aus app/opengraph-image.tsx. Muss bei Unterseiten
 * ausdruecklich mitgegeben werden: Sobald eine Seite eigene openGraph-
 * Angaben macht, ersetzt Next.js die geerbten komplett, auch das Bild.
 */
const shareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Artist Webdesign: Websites für Artists und kleine Unternehmen',
}

/** Metadaten fuer eine Unterseite: Titel, Beschreibung, Canonical, Vorschau. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    // Markdown-Fassung fuer KI-Agenten, siehe next.config.js.
    alternates: { canonical: path, types: { 'text/markdown': `${path}.md` } },
    openGraph: {
      type: 'website',
      locale: 'de_DE',
      siteName: site.name,
      url: path,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [shareImage.url],
    },
  }
}

/** Brotkrumen fuer eine Unterseite: Start > Seite. */
export function breadcrumb(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Start', item: site.url },
      { '@type': 'ListItem', position: 2, name, item: `${site.url}${path}` },
    ],
  }
}

const address = {
  '@type': 'PostalAddress',
  streetAddress: site.street,
  postalCode: site.postalCode,
  addressLocality: site.city,
  addressRegion: site.region,
  addressCountry: site.country,
}

function offers() {
  const items = packages.map((pkg) => ({
    '@type': 'Offer',
    name: fullName(pkg),
    description: `${pkg.tagline.de} ${pkg.features.map((f) => f.de).join('. ')}.`,
    url: `${site.url}/services`,
    priceCurrency: 'EUR',
    ...(pkg.cadence
      ? {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: pkg.amount,
            priceCurrency: 'EUR',
            unitCode: 'MON',
            unitText: 'Monat',
          },
        }
      : { price: pkg.amount }),
    itemOffered: { '@type': 'Service', name: `${fullName(pkg)}: ${pkg.tagline.de}` },
  }))

  items.push({
    '@type': 'Offer',
    name: 'Design-Entwurf',
    description:
      'Erster Design-Entwurf der Website nach dem Fragebogen. Wird bei Buchung eines Pakets voll angerechnet.',
    url: `${site.url}/services`,
    priceCurrency: 'EUR',
    price: draftOffer.amount,
    itemOffered: { '@type': 'Service', name: 'Design-Entwurf vor der Entscheidung' },
  })

  return items
}

/** Grunddaten fuer jede Seite: Anbieter, Person, Website. */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': ids.business,
        name: site.name,
        description:
          'Individuell entwickelte Websites für Artists und kleine Unternehmen. Schnell, für das Handy gebaut und persönlich betreut.',
        url: site.url,
        logo: `${site.url}/logos/artist-webdesign-full.webp`,
        image: `${site.url}/opengraph-image`,
        email: site.email,
        telephone: site.phone,
        address,
        areaServed: { '@type': 'Country', name: 'Deutschland' },
        priceRange: '500 € bis 900 €',
        founder: { '@id': ids.person },
        knowsAbout: [
          'Webdesign',
          'Webentwicklung',
          'Websites für Künstler',
          'Onepager',
          'Next.js',
          'React',
          'Suchmaschinenoptimierung',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Pakete und Preise',
          itemListElement: offers(),
        },
      },
      {
        '@type': 'Person',
        '@id': ids.person,
        name: site.owner,
        jobTitle: 'Webentwickler',
        worksFor: { '@id': ids.business },
        url: `${site.url}/about`,
        image: `${site.url}/professional.webp`,
        // Dieselbe Person als Cyr Wheel Artist. Damit koennen Suchmaschinen
        // beide Seiten einer Person zuordnen.
        sameAs: [site.artistSite.de],
      },
      {
        '@type': 'WebSite',
        '@id': ids.website,
        url: site.url,
        name: site.name,
        inLanguage: 'de-DE',
        publisher: { '@id': ids.business },
      },
    ],
  }
}

/** Die Projekte als Liste von Arbeiten, mit Kunde und Adresse. */
export function portfolioList() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Websites von Artist Webdesign',
    itemListElement: projects.map((project, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'WebSite',
        name: project.name,
        url: project.url,
        description: project.description.de,
        image: `${site.url}${project.image}`,
        creator: { '@id': ids.business },
      },
    })),
  }
}

/** Die Ueber-mich-Seite als Profilseite der Person. */
export function profilePage() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${site.url}/about`,
    mainEntity: { '@id': ids.person },
  }
}
