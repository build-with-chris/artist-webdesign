'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import PageHeader from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Button, ButtonLink } from '@/components/ui/Button'
import { TextField, TextAreaField } from '@/components/ui/Field'
import { site } from '@/lib/site'
import { registerTools, textResult } from '@/lib/webmcp'
import { getAttribution } from '@/lib/attribution'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

export default function ContactPage() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '', // Honigtopf gegen Bots
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [isSubmitting, setIsSubmitting] = useState(false)
  // Wann das Formular sichtbar wurde. Der Server sortiert Absendungen aus,
  // die schneller kommen, als ein Mensch tippen kann.
  const shownAt = useRef(0)
  useEffect(() => {
    shownAt.current = Date.now()
  }, [])

  // WebMCP: Ein KI-Agent darf das Formular ausfuellen, aber nicht
  // abschicken. Den Klick auf "Nachricht senden" macht die Person selbst,
  // nachdem sie gesehen hat, was in ihrem Namen rausgeht.
  const formRef = useRef<HTMLFormElement>(null)
  useEffect(() => {
    const controller = new AbortController()
    registerTools(
      [
        {
          name: 'fill_contact_form',
          title: 'Kontaktformular ausfüllen',
          description:
            'Fill in the contact form on this page with name, email and message. It does not send anything: the person reviews the form and presses the send button themselves.',
          inputSchema: {
            type: 'object',
            properties: {
              name: { type: 'string', description: 'Full name of the person writing.' },
              email: { type: 'string', description: 'Email address for the reply.' },
              message: {
                type: 'string',
                description: 'The message, at least 10 characters. German or English.',
              },
            },
            required: ['name', 'email', 'message'],
          },
          execute: (input) => {
            const name = typeof input.name === 'string' ? input.name.trim().slice(0, 100) : ''
            const email = typeof input.email === 'string' ? input.email.trim().slice(0, 254) : ''
            const message =
              typeof input.message === 'string' ? input.message.trim().slice(0, 5000) : ''

            const problems = [
              !name && 'name is empty',
              !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && 'email is not a valid address',
              message.length < 10 && 'message needs at least 10 characters',
            ].filter(Boolean)
            if (problems.length > 0) {
              return textResult(`Form not filled: ${problems.join('; ')}.`, true)
            }

            setFormData((prev) => ({ ...prev, name, email, message }))
            setErrors({})
            setSubmitStatus('idle')
            formRef.current?.querySelector<HTMLButtonElement>('button[type="submit"]')?.focus()

            return textResult(
              'The contact form is filled in but NOT sent. Ask the person to check it and press the send button ("Nachricht senden" / "Send message").'
            )
          },
        },
      ],
      controller.signal
    )
    return () => controller.abort()
  }, [])

  const t = {
    de: {
      eyebrow: 'Kontakt',
      title: 'Schreib mir',
      lead: 'Eine kurze Nachricht reicht. Ich antworte in der Regel am selben Tag.',
      formTitle: 'Nachricht',
      nameLabel: 'Dein Name',
      namePlaceholder: 'Max Mustermann',
      emailLabel: 'E-Mail',
      emailPlaceholder: 'max@beispiel.de',
      messageLabel: 'Deine Nachricht',
      messagePlaceholder: 'Worum geht es? Ein paar Sätze genügen.',
      submitButton: 'Nachricht senden',
      submitting: 'Wird gesendet',
      successMessage: 'Danke, deine Nachricht ist angekommen. Ich melde mich schnell zurück.',
      errorMessage: 'Da hat etwas nicht geklappt. Versuch es noch einmal oder ruf mich an.',
      required: 'Pflichtfelder sind mit einem Stern gekennzeichnet.',
      privacyBefore: 'Deine Angaben nutze ich nur, um dir zu antworten. Mehr dazu in der ',
      privacyLink: 'Datenschutzerklärung',
      directTitle: 'Direkter Draht',
      directText: 'Lieber telefonieren oder per WhatsApp schreiben? Beides geht.',
      phoneLabel: 'Telefon und WhatsApp',
      whatsappCta: 'Auf WhatsApp schreiben',
      emailLabelShort: 'E-Mail',
      projectTitle: 'Schon konkret?',
      projectText: 'Wenn du weißt, was du brauchst, spar dir den Umweg: Der Fragebogen fragt alles ab, was ich für einen Entwurf brauche.',
      projectCta: 'Fragebogen ausfüllen',
      errName: 'Bitte trag deinen Namen ein.',
      errEmail: 'Bitte trag eine gültige E-Mail-Adresse ein.',
      errMessage: 'Bitte schreib ein paar Sätze zu deinem Anliegen.',
    },
    en: {
      eyebrow: 'Contact',
      title: 'Write to me',
      lead: 'A short message is enough. I usually answer the same day.',
      formTitle: 'Message',
      nameLabel: 'Your name',
      namePlaceholder: 'John Doe',
      emailLabel: 'Email',
      emailPlaceholder: 'john@example.com',
      messageLabel: 'Your message',
      messagePlaceholder: 'What is it about? A few sentences are enough.',
      submitButton: 'Send message',
      submitting: 'Sending',
      successMessage: 'Thanks, your message arrived. I will get back to you soon.',
      errorMessage: 'Something went wrong. Try again or give me a call.',
      required: 'Required fields are marked with a star.',
      privacyBefore: 'I only use your details to reply to you. More in the ',
      privacyLink: 'privacy policy',
      directTitle: 'Direct line',
      directText: 'Prefer a call or WhatsApp? Both work.',
      phoneLabel: 'Phone and WhatsApp',
      whatsappCta: 'Message me on WhatsApp',
      emailLabelShort: 'Email',
      projectTitle: 'Already specific?',
      projectText: 'If you know what you need, skip the detour: the questionnaire asks everything I need for a draft.',
      projectCta: 'Fill out questionnaire',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email address.',
      errMessage: 'Please write a few sentences about your request.',
    },
  }[language]

  const validate = (): Errors => {
    const next: Errors = {}
    if (!formData.name.trim()) next.name = t.errName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) next.email = t.errEmail
    if (formData.message.trim().length < 10) next.message = t.errMessage
    return next
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Bot erkannt: still abbrechen, ohne Hinweis.
    if (formData.website) return

    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          contactType: 'general',
          website: formData.website,
          elapsedMs: Date.now() - shownAt.current,
          attribution: getAttribution(),
        }),
      })

      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.message || 'Failed to send message')

      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '', website: '' })
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Fehler verschwindet, sobald der Nutzer nachbessert.
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* Direkte Wege */}
          <div>
            <h2 className="font-display text-display-sm font-normal">{t.directTitle}</h2>
            <p className="mt-3 leading-relaxed text-ink-secondary">{t.directText}</p>

            {/* Nummer und Adresse gross gesetzt, zwischen Linien. Das sind
                die zwei Dinge, die man auf dieser Seite sucht. */}
            <dl className="mt-8 border-b border-line-strong">
              <div className="border-t border-line-strong py-5">
                <dt className="font-display text-base italic text-ink-secondary">
                  {t.phoneLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${site.phone}`}
                    className="font-display text-display-sm text-ink transition-colors hover:text-brand"
                  >
                    {site.phoneDisplay}
                  </a>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block w-fit text-sm font-medium text-brand underline underline-offset-4 hover:text-ink"
                  >
                    {t.whatsappCta}
                  </a>
                </dd>
              </div>
              <div className="border-t border-line-strong py-5">
                <dt className="font-display text-base italic text-ink-secondary">
                  {t.emailLabelShort}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all font-display text-[1.1rem] leading-snug text-ink transition-colors hover:text-brand sm:text-display-sm"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <h2 className="font-display text-display-sm font-normal">{t.projectTitle}</h2>
              <p className="mt-3 max-w-md leading-relaxed text-ink-secondary">{t.projectText}</p>
              <ButtonLink href="/start-project" size="md" arrow className="mt-5">
                {t.projectCta}
              </ButtonLink>
            </div>
          </div>

          {/* Formular */}
          <div className="rounded-lg border border-line-strong bg-surface-raised p-7 sm:p-9">
            <h2 className="font-display text-display-sm font-normal">{t.formTitle}</h2>

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <TextField
                label={t.nameLabel}
                name="name"
                value={formData.name}
                onChange={handleChange}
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
                onChange={handleChange}
                placeholder={t.emailPlaceholder}
                autoComplete="email"
                error={errors.email}
                required
              />
              <TextAreaField
                label={t.messageLabel}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t.messagePlaceholder}
                rows={6}
                error={errors.message}
                required
              />

              {/* Honigtopf: fuer Menschen unsichtbar, Bots fuellen ihn aus. */}
              <div className="absolute left-[-9999px] opacity-0" aria-hidden="true">
                <label htmlFor="contact-website">Website (leave blank)</label>
                <input
                  type="text"
                  id="contact-website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <Button type="submit" size="lg" arrow disabled={isSubmitting} className="w-full">
                {isSubmitting ? t.submitting : t.submitButton}
              </Button>

              <p className="text-xs leading-relaxed text-ink-muted">
                {t.required} {t.privacyBefore}
                <Link href="/privacy" className="underline underline-offset-2 hover:text-brand">
                  {t.privacyLink}
                </Link>
                .
              </p>

              {submitStatus === 'success' && (
                <p
                  role="status"
                  className="rounded-md border border-green-700/30 bg-green-50 p-4 text-sm text-green-900"
                >
                  {t.successMessage}
                </p>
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
          </div>
        </div>
      </Section>
    </>
  )
}
