/**
 * Die Pakete. Eine Quelle fuer Startseite, Leistungsseite, strukturierte
 * Daten und llms.txt.
 */
export interface Package {
  id: 'basic' | 'advanced' | 'care'
  name: string
  /** Preis in Euro als Zahl, fuer die strukturierten Daten. */
  amount: number
  price: { de: string; en: string }
  /** Streichpreis, falls es einen gibt. */
  compare?: { de: string; en: string }
  cadence?: { de: string; en: string }
  tagline: { de: string; en: string }
  features: { de: string; en: string }[]
  featured?: boolean
  /** Laufender Teil jedes Pakets, kein eigenes Angebot. */
  addon?: boolean
}

export const packages: Package[] = [
  {
    id: 'basic',
    name: 'Basic',
    amount: 500,
    price: { de: '500 €', en: '€500' },
    tagline: {
      de: 'Der solide Start: ein klarer Onepager, der alles Wichtige zeigt.',
      en: 'A solid start: one clear page that shows everything that matters.',
    },
    features: [
      { de: 'Startseite, Angebot, Projekte und Kontakt', en: 'Home, services, work and contact' },
      { de: 'Mobil optimiert und für Suchmaschinen aufbereitet', en: 'Mobile optimised and prepared for search engines' },
      { de: 'Schnelle Ladezeiten', en: 'Fast loading times' },
      { de: 'Texte und Bilder lassen sich später leicht tauschen', en: 'Text and images are easy to swap later' },
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced',
    amount: 900,
    price: { de: '900 €', en: '€900' },
    compare: { de: 'statt 1400 €', en: 'instead of €1400' },
    tagline: {
      de: 'Für mehr Spielraum und Wachstum.',
      en: 'For more room and growth.',
    },
    features: [
      { de: 'Mehrseitige Website oder Anbindung an ein CMS', en: 'Multi-page website or CMS integration' },
      { de: 'Blog, Galerie, Video- oder Buchungsbereiche', en: 'Blog, gallery, video or booking sections' },
      { de: 'Formulare mit Prüfung der Eingaben', en: 'Forms with input validation' },
      { de: 'Analytics und SEO-Feinschliff', en: 'Analytics and SEO fine-tuning' },
    ],
    featured: true,
  },
  {
    id: 'care',
    name: 'Hosting und Pflege',
    amount: 20,
    price: { de: '20 €', en: '€20' },
    cadence: { de: 'pro Monat', en: 'per month' },
    tagline: {
      de: 'Gehört zu jedem Paket. Die Domain ist enthalten.',
      en: 'Part of every package. The domain is included.',
    },
    features: [
      { de: 'Hosting auf einem schnellen, zuverlässigen Server', en: 'Hosting on a fast, reliable server' },
      { de: 'Neue Bilder, Texte oder Termine innerhalb von 24 Stunden', en: 'New images, texts or dates within 24 hours' },
      { de: 'SSL-Zertifikat und regelmäßige Sicherheitsupdates', en: 'SSL certificate and regular security updates' },
      { de: 'Du sagst, was du brauchst, ich kümmere mich', en: 'You say what you need, I take care of it' },
    ],
    addon: true,
  },
]

/** Der Design-Entwurf vor der Entscheidung. Wird auf jedes Paket angerechnet. */
export const draftOffer = { amount: 40, price: { de: '40 €', en: '€40' } } as const
