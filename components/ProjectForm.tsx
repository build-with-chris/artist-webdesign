'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { Button } from './ui/Button'
import { TextField, TextAreaField, SelectField, ChoiceTile } from './ui/Field'
import Ring from './ui/Ring'
import { Eyebrow } from './ui/Section'
import { previewFontClass } from '@/lib/fonts'
import { getAttribution } from '@/lib/attribution'

interface ProjectFormProps {
  language: 'de' | 'en'
}

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  currentSite: '',
  scope: '',
  style: '',
  colors: [] as string[],
  fonts: '',
  goal: [] as string[],
  usp: '',
  notes: '',
  targetAudience: [] as string[],
  updateFrequency: '',
  exampleSites: '',
  budget: '',
  timeline: '',
  website: '', // Honigtopf
}

type FormData = typeof emptyForm
type Errors = Partial<Record<keyof FormData, string>>

const PACKAGE_IDS = ['basic', 'advanced'] as const

/** Millisekunden seit einem Zeitpunkt. Wird nur beim Absenden gerufen. */
const msSince = (start: number) => Date.now() - start

/**
 * Wer auf der Leistungsseite "Dieses Paket anfragen" klickt, landet mit
 * ?paket=basic oder ?paket=advanced hier. Das Paket ist dann im dritten
 * Schritt schon ausgewaehlt, statt dass man es ein zweites Mal suchen muss.
 * Auf dem Server gibt es keine Adresszeile, dort bleibt die Auswahl leer.
 */
function usePackageFromUrl(): string {
  return useSyncExternalStore(
    () => () => {},
    () => {
      const value = new URLSearchParams(window.location.search).get('paket') ?? ''
      return (PACKAGE_IDS as readonly string[]).includes(value) ? value : ''
    },
    () => ''
  )
}

/**
 * Der Fragebogen fuehrt jetzt durch drei Etappen statt vierzehn Felder am
 * Stueck zu zeigen. Inhalt und uebertragene Daten sind unveraendert, nur der
 * Weg dahin ist kuerzer: Fortschrittsbalken oben, Pruefung je Etappe, und
 * die Schriftvorschau zeigt endlich die echten Schriften.
 */
export default function ProjectForm({ language }: ProjectFormProps) {
  const [formData, setFormData] = useState<FormData>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [step, setStep] = useState(0)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [isSubmitting, setIsSubmitting] = useState(false)
  // Wann der Fragebogen sichtbar wurde. Der Server sortiert Absendungen
  // aus, die schneller kommen, als ein Mensch klicken kann.
  const shownAt = useRef(0)
  useEffect(() => {
    shownAt.current = Date.now()
  }, [])

  const packageFromUrl = usePackageFromUrl()
  // Eine eigene Auswahl im Formular hat Vorrang vor dem Link.
  const budget = formData.budget || packageFromUrl

  const t = {
    de: {
      title: 'Projekt anfragen',
      subtitle: 'In etwa fünf Minuten zum ersten Entwurf deiner Seite.',
      intro:
        'Der Entwurf kostet 40 €. Sie werden erst fällig, wenn er fertig ist und professionellen Ansprüchen genügt, und auf dein Paket angerechnet. Das Absenden des Fragebogens kostet nichts und verpflichtet dich zu nichts.',
      stepOf: (a: number, b: number) => `Schritt ${a} von ${b}`,
      steps: ['Dein Projekt', 'Dein Stil', 'Rahmen'],
      stepHints: [
        'Wer bist du und was soll die Website leisten? Pflicht sind nur die drei Angaben mit Stern.',
        'Damit ich weiß, wie dein Entwurf aussehen soll. Alles hier ist freiwillig: Lass aus, wozu du keine Meinung hast.',
        'Zeitrahmen, Paket und alles, was mir sonst hilft. Auch hier ist alles freiwillig.',
      ],
      back: 'Zurück',
      next: 'Weiter',
      nameLabel: 'Dein Name',
      namePlaceholder: 'Max Mustermann',
      emailLabel: 'E-Mail',
      emailPlaceholder: 'max@beispiel.de',
      phoneLabel: 'Telefon (freiwillig)',
      phoneHint: 'Falls du lieber angerufen wirst.',
      currentSiteLabel: 'Deine jetzige Website oder dein Profil (freiwillig)',
      currentSitePlaceholder: 'deine-seite.de oder dein Instagram-Name',
      currentSiteHint: 'Dann sehe ich vorab, was es schon gibt.',
      scopeLabel: 'Was ist dir am wichtigsten?',
      scopeOptions: [
        { value: 'onepager', label: 'Schnell online', desc: 'Eine Seite, schnell und klar' },
        { value: 'multipage', label: 'Mehrere Seiten', desc: 'Verschiedene Unterseiten und Inhalte' },
        { value: 'portfolio', label: 'Meine Arbeiten zeigen', desc: 'Portfolio und Projekte präsentieren' },
        { value: 'booking', label: 'Buchungen ermöglichen', desc: 'Termine und Events online buchbar' },
        { value: 'blog', label: 'Regelmäßig Inhalte teilen', desc: 'Blog oder News-Bereich' },
        { value: 'other', label: 'Etwas anderes', desc: 'Erzähl mir davon' },
      ],
      goalLabel: 'Was soll deine Website erreichen?',
      goalHint: 'Mehrfachauswahl möglich',
      goalOptions: [
        { value: 'bookings', label: 'Mehr Buchungen' },
        { value: 'portfolio', label: 'Portfolio zeigen' },
        { value: 'info', label: 'Informationen teilen' },
        { value: 'contact', label: 'Kontaktaufnahme' },
        { value: 'sales', label: 'Produkte verkaufen' },
        { value: 'events', label: 'Events bewerben' },
        { value: 'credibility', label: 'Glaubwürdigkeit zeigen' },
      ],
      styleLabel: 'Welcher Stil passt zu dir?',
      styleOptions: [
        { value: 'minimalist', label: 'Minimalistisch', desc: 'Aufgeräumt und einfach' },
        { value: 'elegant', label: 'Elegant', desc: 'Klassisch und edel' },
        { value: 'modern', label: 'Modern', desc: 'Klar und aktuell' },
        { value: 'playful', label: 'Verspielt', desc: 'Kreativ und locker' },
        { value: 'professional', label: 'Professionell', desc: 'Seriös und vertrauenswürdig' },
        { value: 'bold', label: 'Mutig', desc: 'Auffällig und stark' },
      ],
      colorsLabel: 'Welches Farbschema gefällt dir?',
      colorsOptions: [
        { value: 'monochrome', label: 'Monochrom', desc: 'Schwarz, Weiß, Grautöne', colors: ['#0c0c0e', '#f5f4f1', '#6b6b70'] },
        { value: 'warm', label: 'Warme Töne', desc: 'Orange, Gold, Beige', colors: ['#ff6a1a', '#eab308', '#fde68a'] },
        { value: 'cool', label: 'Kühle Töne', desc: 'Blau, Mint, Türkis', colors: ['#2563eb', '#14b8a6', '#67e8f9'] },
        { value: 'earth', label: 'Erdtöne', desc: 'Braun, Beige, Terrakotta', colors: ['#92400e', '#a8a29e', '#c2410c'] },
        { value: 'bold', label: 'Kontrastreich', desc: 'Schwarz, Weiß, Akzentfarbe', colors: ['#0c0c0e', '#f5f4f1', '#dc2626'] },
        { value: 'pastel', label: 'Pastell', desc: 'Sanfte, zarte Töne', colors: ['#fbcfe8', '#ddd6fe', '#bfdbfe'] },
      ],
      fontsLabel: 'Welche Schrift gefällt dir?',
      fontsHint: 'Die Vorschau zeigt die echte Schrift.',
      fontsSample: 'Meine Arbeit erzählt Geschichten',
      fontsOptions: [
        { value: 'clean', label: 'Inter', desc: 'Modern und klar' },
        { value: 'elegant', label: 'Playfair Display', desc: 'Klassisch und elegant' },
        { value: 'bold', label: 'Montserrat', desc: 'Kraftvoll und auffällig' },
        { value: 'minimal', label: 'Roboto', desc: 'Sauber und zurückhaltend' },
        { value: 'creative', label: 'Poppins', desc: 'Freundlich und rund' },
        { value: 'tech', label: 'Space Mono', desc: 'Technisch und eigen' },
      ],
      targetAudienceLabel: 'Wen soll deine Website ansprechen?',
      targetAudienceHint: 'Mehrfachauswahl möglich',
      targetAudienceOptions: [
        { value: 'private', label: 'Brautpaare und Privatleute' },
        { value: 'locals', label: 'Kundschaft aus der Umgebung' },
        { value: 'eventmanagers', label: 'Veranstalter und Agenturen' },
        { value: 'businesses', label: 'Firmen' },
        { value: 'galleries', label: 'Galerien und Sammler' },
        { value: 'artists', label: 'Künstler und Kreative' },
        { value: 'fans', label: 'Fans und Community' },
        { value: 'public', label: 'Öffentlichkeit' },
        { value: 'other', label: 'Andere' },
      ],
      uspLabel: 'Was macht dich besonders?',
      uspPlaceholder: 'Kurz und in deinen Worten.',
      notesLabel: 'Was sollte ich sonst wissen? (freiwillig)',
      notesPlaceholder: 'Zum Beispiel: Die Domain habe ich schon. Oder: Texte und Fotos fehlen noch.',
      updateFrequencyLabel: 'Wie oft willst du Inhalte aktualisieren?',
      updateFrequencyOptions: [
        { value: '', label: 'Bitte auswählen' },
        { value: 'rarely', label: 'Selten, einmal im Jahr oder weniger' },
        { value: 'occasional', label: 'Gelegentlich, ein paar Mal im Jahr' },
        { value: 'regular', label: 'Regelmäßig, monatlich' },
        { value: 'frequent', label: 'Häufig, wöchentlich oder öfter' },
      ],
      timelineLabel: 'Wann soll die Website online gehen?',
      timelineOptions: [
        { value: '', label: 'Bitte auswählen' },
        { value: 'asap', label: 'So schnell wie möglich' },
        { value: 'month', label: 'In einem Monat' },
        { value: 'quarter', label: 'In zwei bis drei Monaten' },
        { value: 'flexible', label: 'Flexibel' },
      ],
      budgetLabel: 'Welches Paket passt zu dir?',
      budgetOptions: [
        { value: 'basic', label: 'Basic', desc: '500 € · Onepager, schnell online' },
        { value: 'advanced', label: 'Advanced', desc: '900 € · Mehrseitig, erweiterte Funktionen' },
        { value: 'custom', label: 'Individuell', desc: 'Lass uns gemeinsam planen' },
      ],
      budgetHint: 'Zu jedem Paket gehören Hosting und Pflege für 20 € im Monat. Die Domain ist darin enthalten.',
      exampleSitesLabel: 'Beispielseiten',
      exampleSitesOptional: 'freiwillig',
      exampleSitesPlaceholder: 'Links zu Websites, die dir gefallen',
      submitButton: 'Anfrage senden',
      submitting: 'Wird gesendet',
      submitNote: 'Das Absenden kostet nichts und verpflichtet dich zu nichts. Ich melde mich mit den nächsten Schritten bei dir.',
      privacyBefore: 'Deine Angaben nutze ich nur für deine Anfrage. Mehr dazu in der ',
      privacyLink: 'Datenschutzerklärung',
      successTitle: 'Angekommen',
      successMessage: 'Danke, deine Anfrage ist da. Ich schaue mir deine Antworten an und melde mich, meist noch am selben Tag.',
      errorMessage: 'Da hat etwas nicht geklappt. Versuch es noch einmal oder schreib mir direkt.',
      errName: 'Bitte trag deinen Namen ein.',
      errEmail: 'Bitte trag eine gültige E-Mail-Adresse ein.',
      errScope: 'Bitte wähl aus, was dir am wichtigsten ist.',
      restart: 'Noch eine Anfrage senden',
    },
    en: {
      title: 'Request a project',
      subtitle: 'About five minutes to a first draft of your site.',
      intro:
        'The draft costs €40. It is only due once it is finished and meets professional standards, and it is credited towards your package. Sending the questionnaire costs nothing and commits you to nothing.',
      stepOf: (a: number, b: number) => `Step ${a} of ${b}`,
      steps: ['Your project', 'Your style', 'The frame'],
      stepHints: [
        'Who are you and what should the website do? Only the three fields with a star are required.',
        'So I know what your draft should look like. Everything here is optional: skip what you have no opinion on.',
        'Timing, package and anything else that helps. Everything here is optional too.',
      ],
      back: 'Back',
      next: 'Next',
      nameLabel: 'Your name',
      namePlaceholder: 'John Doe',
      emailLabel: 'Email',
      emailPlaceholder: 'john@example.com',
      phoneLabel: 'Phone (optional)',
      phoneHint: 'If you would rather get a call.',
      currentSiteLabel: 'Your current website or profile (optional)',
      currentSitePlaceholder: 'your-site.com or your Instagram name',
      currentSiteHint: 'So I can see what already exists.',
      scopeLabel: 'What matters most to you?',
      scopeOptions: [
        { value: 'onepager', label: 'Get online fast', desc: 'One page, quick and clear' },
        { value: 'multipage', label: 'Multiple pages', desc: 'Different pages and content' },
        { value: 'portfolio', label: 'Show my work', desc: 'Present portfolio and projects' },
        { value: 'booking', label: 'Enable bookings', desc: 'Book appointments and events online' },
        { value: 'blog', label: 'Share content regularly', desc: 'Blog or news section' },
        { value: 'other', label: 'Something else', desc: 'Tell me about it' },
      ],
      goalLabel: 'What should your website achieve?',
      goalHint: 'Pick as many as you like',
      goalOptions: [
        { value: 'bookings', label: 'More bookings' },
        { value: 'portfolio', label: 'Show portfolio' },
        { value: 'info', label: 'Share information' },
        { value: 'contact', label: 'Get in touch' },
        { value: 'sales', label: 'Sell products' },
        { value: 'events', label: 'Promote events' },
        { value: 'credibility', label: 'Show credibility' },
      ],
      styleLabel: 'Which style fits you?',
      styleOptions: [
        { value: 'minimalist', label: 'Minimalist', desc: 'Clean and simple' },
        { value: 'elegant', label: 'Elegant', desc: 'Classic and refined' },
        { value: 'modern', label: 'Modern', desc: 'Clear and current' },
        { value: 'playful', label: 'Playful', desc: 'Creative and loose' },
        { value: 'professional', label: 'Professional', desc: 'Serious and trustworthy' },
        { value: 'bold', label: 'Bold', desc: 'Eye-catching and strong' },
      ],
      colorsLabel: 'Which colour scheme appeals to you?',
      colorsOptions: [
        { value: 'monochrome', label: 'Monochrome', desc: 'Black, white, greys', colors: ['#0c0c0e', '#f5f4f1', '#6b6b70'] },
        { value: 'warm', label: 'Warm tones', desc: 'Orange, gold, beige', colors: ['#ff6a1a', '#eab308', '#fde68a'] },
        { value: 'cool', label: 'Cool tones', desc: 'Blue, mint, turquoise', colors: ['#2563eb', '#14b8a6', '#67e8f9'] },
        { value: 'earth', label: 'Earth tones', desc: 'Brown, beige, terracotta', colors: ['#92400e', '#a8a29e', '#c2410c'] },
        { value: 'bold', label: 'High contrast', desc: 'Black, white, accent colour', colors: ['#0c0c0e', '#f5f4f1', '#dc2626'] },
        { value: 'pastel', label: 'Pastel', desc: 'Soft, gentle tones', colors: ['#fbcfe8', '#ddd6fe', '#bfdbfe'] },
      ],
      fontsLabel: 'Which typeface do you like?',
      fontsHint: 'The preview shows the real typeface.',
      fontsSample: 'My work tells stories',
      fontsOptions: [
        { value: 'clean', label: 'Inter', desc: 'Modern and clear' },
        { value: 'elegant', label: 'Playfair Display', desc: 'Classic and elegant' },
        { value: 'bold', label: 'Montserrat', desc: 'Powerful and striking' },
        { value: 'minimal', label: 'Roboto', desc: 'Clean and restrained' },
        { value: 'creative', label: 'Poppins', desc: 'Friendly and round' },
        { value: 'tech', label: 'Space Mono', desc: 'Technical and distinct' },
      ],
      targetAudienceLabel: 'Who should your website speak to?',
      targetAudienceHint: 'Pick as many as you like',
      targetAudienceOptions: [
        { value: 'private', label: 'Couples and private clients' },
        { value: 'locals', label: 'Customers nearby' },
        { value: 'eventmanagers', label: 'Organisers and agencies' },
        { value: 'businesses', label: 'Companies' },
        { value: 'galleries', label: 'Galleries and collectors' },
        { value: 'artists', label: 'Artists and creatives' },
        { value: 'fans', label: 'Fans and community' },
        { value: 'public', label: 'General public' },
        { value: 'other', label: 'Other' },
      ],
      uspLabel: 'What makes you special?',
      uspPlaceholder: 'Short and in your own words.',
      notesLabel: 'Anything else I should know? (optional)',
      notesPlaceholder: 'For example: I already own the domain. Or: texts and photos are still missing.',
      updateFrequencyLabel: 'How often do you want to update content?',
      updateFrequencyOptions: [
        { value: '', label: 'Please select' },
        { value: 'rarely', label: 'Rarely, once a year or less' },
        { value: 'occasional', label: 'Occasionally, a few times a year' },
        { value: 'regular', label: 'Regularly, monthly' },
        { value: 'frequent', label: 'Frequently, weekly or more' },
      ],
      timelineLabel: 'When should the website go live?',
      timelineOptions: [
        { value: '', label: 'Please select' },
        { value: 'asap', label: 'As soon as possible' },
        { value: 'month', label: 'In one month' },
        { value: 'quarter', label: 'In two to three months' },
        { value: 'flexible', label: 'Flexible' },
      ],
      budgetLabel: 'Which package fits you?',
      budgetOptions: [
        { value: 'basic', label: 'Basic', desc: '€500 · One-pager, quickly online' },
        { value: 'advanced', label: 'Advanced', desc: '€900 · Multi-page, advanced features' },
        { value: 'custom', label: 'Custom', desc: 'Let us plan it together' },
      ],
      budgetHint: 'Every package comes with hosting and maintenance for €20 a month. The domain is included.',
      exampleSitesLabel: 'Example sites',
      exampleSitesOptional: 'optional',
      exampleSitesPlaceholder: 'Links to websites you like',
      submitButton: 'Send request',
      submitting: 'Sending',
      submitNote: 'Sending this costs nothing and commits you to nothing. I will get back to you with the next steps.',
      privacyBefore: 'I only use your details for your request. More in the ',
      privacyLink: 'privacy policy',
      successTitle: 'Received',
      successMessage: 'Thank you, your request is in. I will look at your answers and get back to you, usually the same day.',
      errorMessage: 'Something went wrong. Try again or write to me directly.',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email address.',
      errScope: 'Please pick what matters most to you.',
      restart: 'Send another request',
    },
  }[language]

  const totalSteps = t.steps.length

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const toggleArray = (field: 'colors' | 'goal' | 'targetAudience', value: string) => {
    setFormData((prev) => {
      const current = prev[field]
      return {
        ...prev,
        [field]: current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      }
    })
  }

  // Nur der erste Schritt hat Pflichtfelder, der Rest ist freiwillig.
  const validateStep = (index: number): Errors => {
    if (index !== 0) return {}
    const next: Errors = {}
    if (!formData.name.trim()) next.name = t.errName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) next.email = t.errEmail
    if (!formData.scope) next.scope = t.errScope
    return next
  }

  const goToStep = (index: number) => {
    setStep(index)
    // Zum Formularanfang, damit der neue Schritt sichtbar beginnt.
    document.getElementById('fragebogen')?.scrollIntoView({ block: 'start' })
  }

  const handleNext = () => {
    const found = validateStep(step)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      // Die Fehler stehen oben, der Knopf unten. Ohne Sprung sieht es so
      // aus, als passiere beim Klick nichts.
      document.getElementById('fragebogen')?.scrollIntoView({ block: 'start' })
      return
    }
    goToStep(Math.min(step + 1, totalSteps - 1))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.website) return

    const found = validateStep(0)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      goToStep(0)
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          budget,
          elapsedMs: msSince(shownAt.current),
          attribution: getAttribution(),
        }),
      })

      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.message || 'Failed to send email')

      setSubmitStatus('success')
      setFormData(emptyForm)
      // Die Bestaetigung steht oben. Ohne Sprung sieht man nach dem Klick
      // nur den Footer und weiss nicht, ob es geklappt hat.
      window.scrollTo({ top: 0 })
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitStatus === 'success') {
    return (
      <section className="mx-auto w-full max-w-2xl px-5 py-32 text-center sm:px-8 md:py-40">
        {/* Ein Ring statt eines Hakens im Kreis: das Rad. */}
        <span
          aria-hidden
          className="mx-auto mb-8 block h-14 w-14 rounded-full border-2 border-brand"
        />
        <h1 className="font-display text-display-md font-normal">{t.successTitle}</h1>
        <p className="mx-auto mt-5 max-w-md text-lead text-ink-secondary">{t.successMessage}</p>
        <Button
          variant="secondary"
          size="lg"
          className="mt-9"
          onClick={() => {
            setSubmitStatus('idle')
            setStep(0)
          }}
        >
          {t.restart}
        </Button>
      </section>
    )
  }

  return (
    <section id="fragebogen" className="mx-auto w-full max-w-3xl px-5 py-28 sm:px-8 md:py-36">
      <header className="mb-12">
        <h1 className="font-display text-display-lg font-normal">{t.title}</h1>
        <p className="mt-5 max-w-xl text-lead text-ink-secondary">{t.subtitle}</p>
        {/* Was der Entwurf kostet und wann, bevor jemand etwas eintraegt.
            Wer ueber "Entwurf fuer 40 Euro anfragen" kommt, sucht genau das. */}
        <p className="mt-4 max-w-xl border-l-2 border-brand pl-4 text-sm leading-relaxed text-ink-secondary">
          {t.intro}
        </p>
      </header>

      {/* Fortschritt */}
      <div className="mb-10">
        <Eyebrow className="mb-4">{t.stepOf(step + 1, totalSteps)}</Eyebrow>

        <ol className="flex gap-2">
          {t.steps.map((label, idx) => (
            <li key={label} className="flex-1">
              <button
                type="button"
                // Zurueckspringen ist immer erlaubt, vorspringen erst nach Pruefung.
                onClick={() => idx < step && goToStep(idx)}
                disabled={idx > step}
                aria-current={idx === step ? 'step' : undefined}
                className={`w-full text-left ${idx < step ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <span
                  className={`block h-0.5 transition-colors duration-300 ${
                    idx <= step ? 'bg-brand' : 'bg-line-strong'
                  }`}
                />
                <span
                  className={`mt-3 flex items-baseline gap-2 text-sm font-medium transition-colors ${
                    idx <= step ? 'text-ink' : 'text-ink-muted'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`font-display text-xl italic leading-none ${
                      idx <= step ? 'text-brand' : ''
                    }`}
                  >
                    {idx + 1}
                  </span>
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <p className="mt-5 text-sm text-ink-secondary">{t.stepHints[step]}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-10">
        {/* Schritt 1: Kontakt und Zweck */}
        {step === 0 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label={t.nameLabel}
                name="name"
                value={formData.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder={t.namePlaceholder}
                autoComplete="name"
                error={errors.name}
                required
              />
              <TextField
                label={t.emailLabel}
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) => set('email', e.target.value)}
                placeholder={t.emailPlaceholder}
                autoComplete="email"
                error={errors.email}
                required
              />
              <TextField
                label={t.currentSiteLabel}
                name="currentSite"
                value={formData.currentSite}
                onChange={(e) => set('currentSite', e.target.value)}
                placeholder={t.currentSitePlaceholder}
                hint={t.currentSiteHint}
              />
              <TextField
                label={t.phoneLabel}
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => set('phone', e.target.value)}
                autoComplete="tel"
                hint={t.phoneHint}
              />
            </div>

            <fieldset>
              <legend className="mb-4 font-display text-xl leading-snug text-ink">
                {t.scopeLabel} <span className="text-brand">*</span>
              </legend>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.scopeOptions.map((option) => (
                  <ChoiceTile
                    key={option.value}
                    selected={formData.scope === option.value}
                    onClick={() => set('scope', option.value)}
                  >
                    <span className="block font-semibold text-ink">{option.label}</span>
                    <span className="mt-1 block text-xs text-ink-muted">{option.desc}</span>
                  </ChoiceTile>
                ))}
              </div>
              {errors.scope && <p className="mt-2 text-xs text-red-700">{errors.scope}</p>}
            </fieldset>

            <fieldset>
              <legend className="mb-1 font-display text-xl leading-snug text-ink">{t.goalLabel}</legend>
              <p className="mb-4 text-sm text-ink-muted">{t.goalHint}</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.goalOptions.map((option) => (
                  <ChoiceTile
                    key={option.value}
                    selected={formData.goal.includes(option.value)}
                    onClick={() => toggleArray('goal', option.value)}
                    className="flex items-center gap-3"
                  >
                    <Ring center filled={formData.goal.includes(option.value)} />
                    <span className="text-sm font-medium">{option.label}</span>
                  </ChoiceTile>
                ))}
              </div>
            </fieldset>
          </>
        )}

        {/* Schritt 2: Anmutung */}
        {step === 1 && (
          <>
            <fieldset>
              <legend className="mb-4 font-display text-xl leading-snug text-ink">{t.styleLabel}</legend>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.styleOptions.map((option) => (
                  <ChoiceTile
                    key={option.value}
                    selected={formData.style === option.value}
                    onClick={() => set('style', option.value)}
                  >
                    <span className="block font-semibold text-ink">{option.label}</span>
                    <span className="mt-1 block text-xs text-ink-muted">{option.desc}</span>
                  </ChoiceTile>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-display text-xl leading-snug text-ink">
                {t.colorsLabel}
              </legend>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.colorsOptions.map((option) => (
                  <ChoiceTile
                    key={option.value}
                    selected={formData.colors.includes(option.value)}
                    onClick={() => set('colors', [option.value])}
                  >
                    <span className="mb-3 flex gap-1.5">
                      {option.colors.map((hex) => (
                        <span
                          key={hex}
                          className="h-9 flex-1 rounded-sm ring-1 ring-inset ring-white/10"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                    <span className="block font-semibold text-ink">{option.label}</span>
                    <span className="mt-1 block text-xs text-ink-muted">{option.desc}</span>
                  </ChoiceTile>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-1 font-display text-xl leading-snug text-ink">{t.fontsLabel}</legend>
              <p className="mb-4 text-sm text-ink-muted">{t.fontsHint}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {t.fontsOptions.map((option) => (
                  <ChoiceTile
                    key={option.value}
                    selected={formData.fonts === option.value}
                    onClick={() => set('fonts', option.value)}
                  >
                    <span
                      className={`block text-xl leading-snug text-ink ${previewFontClass[option.value]}`}
                    >
                      {t.fontsSample}
                    </span>
                    <span className="mt-3 flex items-baseline gap-2 border-t border-line-subtle pt-3">
                      <span className="text-sm font-semibold text-ink">{option.label}</span>
                      <span className="text-xs text-ink-muted">{option.desc}</span>
                    </span>
                  </ChoiceTile>
                ))}
              </div>
            </fieldset>
          </>
        )}

        {/* Schritt 3: Rahmenbedingungen */}
        {step === 2 && (
          <>
            <fieldset>
              <legend className="mb-4 font-display text-xl leading-snug text-ink">
                {t.budgetLabel}
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {t.budgetOptions.map((option) => (
                  <ChoiceTile
                    key={option.value}
                    selected={budget === option.value}
                    onClick={() => set('budget', option.value)}
                  >
                    <span className="block font-semibold text-ink">{option.label}</span>
                    <span className="mt-1 block text-xs text-ink-muted">{option.desc}</span>
                  </ChoiceTile>
                ))}
              </div>
              <p className="mt-3 text-sm text-ink-muted">{t.budgetHint}</p>
            </fieldset>

            <fieldset>
              <legend className="mb-1 font-display text-xl leading-snug text-ink">
                {t.targetAudienceLabel}
              </legend>
              <p className="mb-4 text-sm text-ink-muted">{t.targetAudienceHint}</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.targetAudienceOptions.map((option) => (
                  <ChoiceTile
                    key={option.value}
                    selected={formData.targetAudience.includes(option.value)}
                    onClick={() => toggleArray('targetAudience', option.value)}
                    className="text-center text-sm font-medium"
                  >
                    {option.label}
                  </ChoiceTile>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                label={t.timelineLabel}
                name="timeline"
                value={formData.timeline}
                onChange={(e) => set('timeline', e.target.value)}
                options={t.timelineOptions}
              />
              <SelectField
                label={t.updateFrequencyLabel}
                name="updateFrequency"
                value={formData.updateFrequency}
                onChange={(e) => set('updateFrequency', e.target.value)}
                options={t.updateFrequencyOptions}
              />
            </div>

            <TextAreaField
              label={t.uspLabel}
              name="usp"
              value={formData.usp}
              onChange={(e) => set('usp', e.target.value)}
              placeholder={t.uspPlaceholder}
              rows={3}
            />

            <TextField
              label={`${t.exampleSitesLabel} (${t.exampleSitesOptional})`}
              name="exampleSites"
              value={formData.exampleSites}
              onChange={(e) => set('exampleSites', e.target.value)}
              placeholder={t.exampleSitesPlaceholder}
            />

            <TextAreaField
              label={t.notesLabel}
              name="notes"
              value={formData.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder={t.notesPlaceholder}
              rows={3}
            />
          </>
        )}

        {/* Honigtopf: fuer Menschen unsichtbar, Bots fuellen ihn aus. */}
        <div className="absolute left-[-9999px] opacity-0" aria-hidden="true">
          <label htmlFor="project-website">Website (leave blank)</label>
          <input
            type="text"
            id="project-website"
            name="website"
            value={formData.website}
            onChange={(e) => set('website', e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Navigation zwischen den Schritten */}
        <div className="flex flex-col gap-3 border-t border-line-subtle pt-8 sm:flex-row-reverse sm:items-center sm:justify-start">
          {/* Die getrennten keys sind wichtig: Ohne sie verwendet React
              denselben Knopf weiter und macht ihn noch waehrend des Klicks
              auf "Weiter" zum Absendeknopf. Der Browser schickte dann den
              Fragebogen ab, bevor Schritt 3 ueberhaupt zu sehen war. */}
          {step < totalSteps - 1 ? (
            <Button key="next" size="lg" arrow onClick={handleNext} className="sm:min-w-48">
              {t.next}
            </Button>
          ) : (
            <Button
              key="submit"
              type="submit"
              size="lg"
              arrow
              disabled={isSubmitting}
              className="sm:min-w-48"
            >
              {isSubmitting ? t.submitting : t.submitButton}
            </Button>
          )}

          {step > 0 && (
            <Button variant="secondary" size="lg" onClick={() => goToStep(step - 1)}>
              {t.back}
            </Button>
          )}
        </div>

        {step === totalSteps - 1 && (
          <div className="-mt-4 space-y-2 text-xs leading-relaxed text-ink-muted">
            <p>{t.submitNote}</p>
            <p>
              {t.privacyBefore}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-brand">
                {t.privacyLink}
              </Link>
              .
            </p>
          </div>
        )}

        {submitStatus === 'error' && (
          <p
            role="alert"
            className="rounded-md border border-red-700/30 bg-red-50 p-4 text-sm text-red-900"
          >
            {t.errorMessage}
          </p>
        )}
      </form>
    </section>
  )
}
