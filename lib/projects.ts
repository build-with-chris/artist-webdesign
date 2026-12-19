/**
 * Die veroeffentlichten Projekte. Eine Quelle fuer Startseite und
 * Projektseite, damit beide nicht auseinanderlaufen.
 *
 * width und height sind die echten Bildmasse. Next.js reserviert damit den
 * Platz vor dem Laden, das Layout springt nicht.
 */
export interface Project {
  name: string
  url: string
  /** Lesbare Domain, falls sie sich nicht aus der URL ablesen laesst. */
  domain?: string
  /**
   * Wer oder was der Kunde ist, in drei, vier Woertern. Steht im Laufband
   * unter dem Logo und auf der Projektkarte. Drei der Seiten gehoeren zur
   * Pepe-Familie und tragen fast dasselbe Logo, erst diese Zeile sagt,
   * welche die Kuppel, welche die Agentur und welche das Kollektiv ist.
   */
  kind: { de: string; en: string }
  /**
   * Hausfarbe der Kundenseite, aus deren eigenem Stylesheet oder Logo
   * abgelesen. Zeigt sich beim Hover, damit jedes Projekt nach sich
   * selbst aussieht und nicht nach dieser Seite.
   */
  accent: string
  /** Was auf der Seite zu sehen ist. Grundlage fuer den Alt-Text. */
  alt: { de: string; en: string }
  description: { de: string; en: string }
  tags: string[]
  image: string
  width: number
  height: number
  /** Handy-Ansicht derselben Seite, 780 px breit. */
  mobileImage: string
  mobileWidth: number
  mobileHeight: number
  /**
   * Freigestelltes Kundenlogo in der Fassung fuer hellen Grund. Fehlt es,
   * wird der Name gesetzt gezeigt. Fuer No Roots Truck und meine eigene
   * Artistenseite liegt keines vor.
   */
  logo?: string
  logoWidth?: number
  logoHeight?: number
  /** Darstellungshoehe in px, ausgeglichen nach Flaeche. */
  logoDisplayHeight?: number
  /** Auf der Startseite zeigen. */
  featured?: boolean
}

/**
 * Die Reihenfolge ist Absicht: Die drei Pepe-Seiten stehen nie
 * nebeneinander, dazwischen liegt immer etwas, das anders aussieht.
 */
export const projects: Project[] = [
  {
    name: 'Pepe Dome',
    url: 'https://pepe-dome.de',
    kind: { de: 'Event-Location im Ostpark', en: 'Event venue in Munich' },
    accent: '#036cca',
    alt: {
      de: 'Startseite des Pepe Dome mit der Zeile Erlebe Artistik hautnah auf dunklem Grund',
      en: 'Pepe Dome homepage with the line Erlebe Artistik hautnah on a dark background',
    },
    description: {
      de: 'Website einer Event-Location. Der Fokus liegt auf Atmosphäre und auf Buchungsanfragen.',
      en: 'Website for an event location. Focused on atmosphere and booking requests.',
    },
    tags: ['Event', 'Location', 'Buchung'],
    image: '/Portfolio/pepe-dome.webp',
    width: 1600,
    height: 889,
    mobileImage: '/Portfolio/mobil/pepe-dome.webp',
    mobileWidth: 780,
    mobileHeight: 1774,
    logo: '/logos/pepe-dome.webp',
    logoWidth: 401,
    logoHeight: 240,
    logoDisplayHeight: 46,
    featured: true,
  },
  {
    name: 'Artist Karlo',
    url: 'https://karlojanke.com/',
    kind: { de: 'Cyr Wheel und Aerial Artist', en: 'Cyr wheel and aerial artist' },
    accent: '#b08a5b',
    alt: {
      de: 'Startseite von Artist Karlo mit einer Aufnahme im rotierenden Cyr Wheel',
      en: 'Artist Karlo homepage showing a performance inside a spinning Cyr Wheel',
    },
    description: {
      de: 'Portfolio für einen Cyr Wheel und Aerial Artist. Klare Struktur, starke Bühnenbilder.',
      en: 'Portfolio for a Cyr Wheel and aerial artist. Clear structure, strong stage imagery.',
    },
    tags: ['Portfolio', 'Artist', 'Next.js'],
    image: '/Portfolio/karlo.webp',
    width: 1600,
    height: 889,
    mobileImage: '/Portfolio/mobil/karlo.webp',
    mobileWidth: 780,
    mobileHeight: 1800,
    logo: '/logos/karlo.webp',
    logoWidth: 378,
    logoHeight: 240,
    logoDisplayHeight: 54,
    featured: true,
  },
  {
    name: 'Julia Mayr Photography',
    url: 'https://www.juliamayr-photo.com/',
    kind: { de: 'Paar- und Hochzeitsfotografie', en: 'Couple and wedding photography' },
    accent: '#8b7355',
    alt: {
      de: 'Startseite von Julia Mayr Photography mit einer Galerie aus Schwarzweißaufnahmen',
      en: 'Julia Mayr Photography homepage with a gallery of black and white images',
    },
    description: {
      de: 'Website für Paar- und Hochzeitsfotografie. Ruhige Galerie, viel Raum für die Bilder.',
      en: 'Website for couple and wedding photography. Calm gallery, plenty of room for the images.',
    },
    tags: ['Fotografie', 'Portfolio', 'Next.js'],
    image: '/Portfolio/julia-mayr.webp',
    width: 1600,
    height: 889,
    mobileImage: '/Portfolio/mobil/julia-mayr.webp',
    mobileWidth: 780,
    mobileHeight: 1766,
    logo: '/logos/julia-mayr.webp',
    logoWidth: 824,
    logoHeight: 240,
    logoDisplayHeight: 44,
    featured: true,
  },
  {
    name: 'Pepe Shows',
    url: 'https://www.pepeshows.com/',
    kind: { de: 'Artistenagentur aus München', en: 'Artist agency from Munich' },
    accent: '#b8860b',
    alt: {
      de: 'Startseite von Pepe Shows mit fünf Artisten vor dunklem Grund und der Zeile Spektakuläre Acts. Klar organisiert.',
      en: 'Pepe Shows homepage with five performers on a dark background and the line Spektakuläre Acts. Klar organisiert.',
    },
    description: {
      de: 'Website einer Artistenagentur. Künstler, Shows und Galerie, dazu ein Booking-Assistent für Anfragen.',
      en: 'Website for an artist agency. Performers, shows and gallery, plus a booking assistant for requests.',
    },
    tags: ['Agentur', 'Booking', 'React'],
    image: '/Portfolio/pepe-shows.webp',
    width: 1600,
    height: 889,
    mobileImage: '/Portfolio/mobil/pepe-shows.webp',
    mobileWidth: 780,
    mobileHeight: 1780,
    logo: '/logos/pepe-shows.webp',
    logoWidth: 406,
    logoHeight: 240,
    logoDisplayHeight: 46,
  },
  {
    name: 'No Roots Truck',
    url: 'https://www.no-roots-truck.de/',
    kind: { de: 'Umgebauter Oldtimer-Truck', en: 'Converted vintage truck' },
    accent: '#a08a3a',
    alt: {
      de: 'Startseite des No Roots Truck mit dem umgebauten roten Lastwagen im Abendlicht',
      en: 'No Roots Truck homepage showing the converted red truck at dusk',
    },
    description: {
      de: 'Mobiles Showcase-Konzept. Verbindet Storytelling mit interaktiven Elementen.',
      en: 'A mobile showcase concept. Combines storytelling with interactive elements.',
    },
    tags: ['Showcase', 'React', 'Storytelling'],
    image: '/Portfolio/no-roots-truck.webp',
    width: 1600,
    height: 889,
    mobileImage: '/Portfolio/mobil/no-roots-truck.webp',
    mobileWidth: 780,
    mobileHeight: 1780,
  },
  {
    name: 'Circus Akademie München',
    // Die Domain traegt einen Umlaut. In Links steht die Punycode-Form,
    // die ueberall funktioniert, gezeigt wird die lesbare.
    url: 'https://www.xn--circusakademiemnchen-3ec.de/',
    domain: 'circusakademiemünchen.de',
    kind: { de: 'Verein für zeitgenössischen Zirkus', en: 'Contemporary circus association' },
    accent: '#016dca',
    alt: {
      de: 'Startseite der Circus Akademie München mit einem Artisten im Cyr Wheel im Nebel und der Zeile Zirkus neu erleben',
      en: 'Circus Akademie München homepage showing a performer in a Cyr Wheel in fog and the line Zirkus neu erleben',
    },
    description: {
      de: 'Vereinsseite der Circus Akademie München. Sie zeigt, wer hinter dem Pepe Dome steht, und führt zu Mitgliedschaft und Förderung.',
      en: 'Site of the Circus Akademie München association. It shows who is behind the Pepe Dome and leads to membership and support.',
    },
    tags: ['Verein', 'Zirkus', 'Next.js'],
    image: '/Portfolio/circus-akademie.webp',
    width: 1600,
    height: 889,
    mobileImage: '/Portfolio/mobil/circus-akademie.webp',
    mobileWidth: 780,
    mobileHeight: 1780,
    logo: '/logos/circus-akademie.webp',
    logoWidth: 215,
    logoHeight: 213,
    logoDisplayHeight: 52,
  },
  {
    name: 'Pepearts',
    url: 'https://pepearts.de',
    kind: { de: 'Kollektiv für zeitgenössischen Zirkus', en: 'Contemporary circus collective' },
    accent: '#2389c7',
    alt: {
      de: 'Startseite von Pepearts mit dem Titel Pepe Collective über einer Aufnahme zweier Artistinnen',
      en: 'Pepearts homepage titled Pepe Collective over a photo of two performers',
    },
    description: {
      de: 'Website eines Kollektivs für zeitgenössischen Zirkus. Ruhiges Layout, große Bilder, kurze Ladezeit.',
      en: 'Website for a contemporary circus collective. Calm layout, large images, quick to load.',
    },
    tags: ['Kollektiv', 'React', 'Vite'],
    image: '/Portfolio/pepe-arts.webp',
    width: 1600,
    height: 889,
    mobileImage: '/Portfolio/mobil/pepe-arts.webp',
    mobileWidth: 780,
    mobileHeight: 1788,
    logo: '/logos/pepearts.webp',
    logoWidth: 452,
    logoHeight: 216,
    logoDisplayHeight: 42,
  },
  {
    name: 'Chris, Cyr Wheel Artist',
    url: 'https://cyrchris.space/',
    kind: { de: 'Meine eigene Artistenseite', en: 'My own artist site' },
    accent: '#f2b705',
    alt: {
      de: 'Startseite von Chris mit der großen Überschrift Cyr Wheel Artist auf hellem Grund, darunter eine gelbe Karte mit Text',
      en: 'Chris’s homepage with the large headline Cyr Wheel Artist on a light background and a yellow text card below',
    },
    description: {
      de: 'Meine eigene Seite als Cyr Wheel Artist. Acts, Showreel und Galerie, dazu ein kurzer Weg zur Anfrage.',
      en: 'My own site as a Cyr wheel artist. Acts, showreel and gallery, plus a short path to a booking request.',
    },
    tags: ['Portfolio', 'Artist', 'Astro'],
    image: '/Portfolio/cyr-chris.webp',
    width: 1600,
    height: 889,
    mobileImage: '/Portfolio/mobil/cyr-chris.webp',
    mobileWidth: 780,
    mobileHeight: 1780,
  },
]
