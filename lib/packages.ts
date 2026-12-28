/**
 * Die Pakete. Eine Quelle fuer Startseite, Leistungsseite, strukturierte
 * Daten und llms.txt.
 *
 * Es gibt zwei Arten: Pakete fuer die Website, einmalig bezahlt, und
 * Stufen fuer Hosting und Pflege, monatlich bezahlt (addon). Zu jeder
 * Website gehoert genau eine Stufe.
 */
interface Text {
  de: string
  en: string
}

export interface Package {
  id: 'basic' | 'advanced' | 'hosting' | 'pflege' | 'rundum'
  name: Text
  /** Preis in Euro als Zahl, fuer die strukturierten Daten. */
  amount: number
  price: Text
  /** Streichpreis, falls es einen gibt. */
  compare?: Text
  cadence?: Text
  tagline: Text
  features: Text[]
  featured?: boolean
  /** Monatliche Stufe fuer Hosting und Pflege, kein eigenes Angebot. */
  addon?: boolean
}

const monthly: Text = { de: 'pro Monat', en: 'per month' }

/** Steckt in jeder Stufe und steht deshalb bei jeder als erster Punkt. */
const careBase: Text = {
  de: 'Hosting, Domain, SSL und Sicherheitsupdates',
  en: 'Hosting, domain, SSL and security updates',
}

export const packages: Package[] = [
  {
    id: 'basic',
    name: { de: 'Basic', en: 'Basic' },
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
    name: { de: 'Advanced', en: 'Advanced' },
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
    id: 'hosting',
    name: { de: 'Hosting', en: 'Hosting' },
    amount: 20,
    price: { de: '20 €', en: '€20' },
    cadence: monthly,
    tagline: {
      de: 'Für Seiten, die sich selten ändern.',
      en: 'For sites that rarely change.',
    },
    features: [
      careBase,
      { de: 'Eine kleine Änderung im Monat', en: 'One small change a month' },
      { de: 'Fertig in drei Werktagen', en: 'Done within three working days' },
    ],
    addon: true,
  },
  {
    id: 'pflege',
    name: { de: 'Pflege', en: 'Care' },
    amount: 35,
    price: { de: '35 €', en: '€35' },
    cadence: monthly,
    tagline: {
      de: 'Wenn öfter Termine, Bilder oder Videos dazukommen.',
      en: 'When new dates, images or videos come in more often.',
    },
    features: [
      careBase,
      { de: 'Bis zu drei kleine Änderungen im Monat', en: 'Up to three small changes a month' },
      { de: 'Fertig in 24 Stunden an Werktagen', en: 'Done within 24 hours on working days' },
    ],
    featured: true,
    addon: true,
  },
  {
    id: 'rundum',
    name: { de: 'Rundum', en: 'All-round' },
    amount: 50,
    price: { de: '50 €', en: '€50' },
    cadence: monthly,
    tagline: {
      de: 'Für Seiten, die laufend ausgebaut werden.',
      en: 'For sites that keep growing.',
    },
    features: [
      careBase,
      { de: 'Bis zu eine Stunde Arbeit im Monat, auch für neue Abschnitte', en: 'Up to one hour of work a month, new sections included' },
      { de: 'Kleine Änderungen in 24 Stunden an Werktagen', en: 'Small changes within 24 hours on working days' },
      { de: 'Jedes Quartal ein Check von Formular, Links und Ladezeit, zählt zur Stunde', en: 'A check of form, links and loading time every quarter, counted towards the hour' },
    ],
    addon: true,
  },
]

/** Einmalige Pakete fuer die Website. */
export const websitePackages = packages.filter((pkg) => !pkg.addon)

/** Monatliche Stufen fuer Hosting und Pflege, die guenstigste zuerst. */
export const carePlans = packages.filter((pkg) => pkg.addon)

/** Was fuer alle drei Stufen gilt. */
export const careRules: { title: Text; text: Text }[] = [
  {
    title: { de: 'Kleine Änderungen', en: 'Small changes' },
    text: {
      de: 'Text, Bild, Video oder Termin tauschen, höchstens 15 Minuten Arbeit. Jede weitere kostet 15 €. Was du nicht nutzt, verfällt am Monatsende.',
      en: 'Swapping a text, image, video or date, 15 minutes of work at most. Each extra one costs €15. What you do not use expires at the end of the month.',
    },
  },
  {
    title: { de: 'Größere Wünsche', en: 'Bigger requests' },
    text: {
      de: 'Für eine neue Unterseite, einen Umbau oder eine Übersetzung nenne ich dir vorher einen Festpreis.',
      en: 'For a new page, a rebuild or a translation I give you a fixed price beforehand.',
    },
  },
  {
    title: { de: 'Domain', en: 'Domain' },
    text: {
      de: 'Eine .de- oder .com-Domain ist enthalten. Sie läuft auf deinen Namen, bei einer Kündigung nimmst du sie mit.',
      en: 'A .de or .com domain is included. It is registered in your name, and you take it with you if you cancel.',
    },
  },
  {
    title: { de: 'Rechnung und Kündigung', en: 'Billing and cancellation' },
    text: {
      de: 'Die Rechnung kommt einmal im Quartal im Voraus. Es gibt keine Mindestlaufzeit, du kündigst mit einem Monat Frist zum Quartalsende.',
      en: 'The invoice comes once a quarter in advance. There is no minimum term, you cancel with one month of notice to the end of the quarter.',
    },
  },
  {
    title: { de: 'Showtage und Urlaub', en: 'Show days and holidays' },
    text: {
      de: 'Ich sage dir vorher Bescheid. An diesen Tagen ruht die Frist für Änderungen.',
      en: 'I let you know in advance. The time limit for changes is paused on those days.',
    },
  },
  {
    title: { de: 'Nicht enthalten', en: 'Not included' },
    text: {
      de: 'E-Mail-Postfächer, Texte schreiben, Rechtstexte prüfen und Werbung.',
      en: 'Email mailboxes, writing texts, checking legal texts and advertising.',
    },
  },
]

/**
 * Name ohne Zusammenhang, fuer strukturierte Daten, llms.txt und API.
 * "Pflege" allein koennte dort alles Moegliche heissen.
 */
export function fullName(pkg: Package, lang: 'de' | 'en' = 'de') {
  if (!pkg.addon) return pkg.name[lang]
  return lang === 'de'
    ? `Hosting und Pflege, Stufe ${pkg.name.de}`
    : `Hosting and maintenance, ${pkg.name.en} plan`
}

/** Der Design-Entwurf vor der Entscheidung. Wird auf jedes Paket angerechnet. */
export const draftOffer = { amount: 40, price: { de: '40 €', en: '€40' } } as const
