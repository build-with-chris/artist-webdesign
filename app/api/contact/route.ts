import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { site } from '@/lib/site'

export const runtime = 'nodejs'
// Frankfurt statt der Vercel-Voreinstellung Washington: Die Anfragen
// kommen fast nur aus Deutschland, und die Daten bleiben so in der EU.
export const preferredRegion = 'fra1'

/**
 * Nimmt Kontaktnachrichten und Projektanfragen entgegen und schickt sie
 * als reine Textmail an das eigene Postfach.
 *
 * Alles, was hier ankommt, ist fremde Eingabe. Deshalb:
 * - nur JSON von der eigenen Seite, mit Groessengrenze
 * - jedes Feld auf Typ und Laenge geprueft, Auswahlfelder gegen feste Listen
 * - Betreff ohne Zeilenumbrueche, damit niemand Kopfzeilen einschleust
 * - nur Text, kein HTML, damit keine fremden Links oder Skripte in der
 *   Mail landen
 * - Absender ist immer das eigene Konto, die Adresse des Besuchers steht
 *   nur im Reply-To
 * - Fehlerdetails bleiben im Server-Log und gehen nicht an den Browser
 */

const MAX_BODY_BYTES = 20_000
const MIN_FILL_MS = 3_000
const RATE_WINDOW_MS = 60_000
const RATE_MAX = 3

const SCOPES = ['onepager', 'multipage', 'portfolio', 'booking', 'blog', 'other'] as const
const STYLES = ['minimalist', 'elegant', 'modern', 'playful', 'professional', 'bold'] as const
const COLORS = ['monochrome', 'warm', 'cool', 'earth', 'bold', 'pastel'] as const
const FONTS = ['clean', 'elegant', 'bold', 'minimal', 'creative', 'tech'] as const
const GOALS = ['bookings', 'portfolio', 'info', 'contact', 'sales', 'events', 'credibility'] as const
const AUDIENCES = ['artists', 'businesses', 'eventmanagers', 'fans', 'public', 'other'] as const
const FREQUENCIES = ['rarely', 'occasional', 'regular', 'frequent'] as const
const TIMELINES = ['asap', 'month', 'quarter', 'flexible'] as const
const BUDGETS = ['basic', 'advanced', 'custom'] as const

const EMAIL_PATTERN = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\]{2,}$/

// Einfache Bremse pro IP. Auf Vercel lebt sie pro Instanz, das reicht
// gegen einzelne Skripte, die das Formular in Schleife abschicken.
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)

  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key)
    }
  }
  return false
}

function clientIp(request: NextRequest): string {
  return (
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  )
}

/** Mehrzeiliger Text: Steuerzeichen raus, Laenge begrenzen. */
function text(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max)
}

/** Einzeilig: zusaetzlich alle Umbrueche zu Leerzeichen. */
function line(value: unknown, max: number): string {
  return text(value, max).replace(/\s+/g, ' ')
}

function pick<T extends string>(value: unknown, allowed: readonly T[]): T | '' {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : ''
}

function pickMany<T extends string>(value: unknown, allowed: readonly T[]): T[] {
  if (!Array.isArray(value)) return []
  return Array.from(new Set(value.map((v) => pick(v, allowed)).filter(Boolean))) as T[]
}

function json(body: { success: boolean }, status = 200) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

/** Nur Anfragen von der eigenen Seite annehmen. */
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return true
  try {
    return new URL(origin).host === request.headers.get('host')
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return json({ success: false }, 403)

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ success: false }, 415)
  }

  // Erst die angekuendigte Groesse pruefen, dann gar nicht erst einlesen.
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
    return json({ success: false }, 413)
  }
  const raw = await request.text()
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return json({ success: false }, 413)

  let data: Record<string, unknown>
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('kein Objekt')
    data = parsed as Record<string, unknown>
  } catch {
    return json({ success: false }, 400)
  }

  // Honigtopf ausgefuellt oder in unter drei Sekunden abgeschickt: sehr
  // wahrscheinlich ein Bot. Er bekommt ein Erfolg zurueck, damit er nicht
  // lernt, was ihn verraten hat.
  if (typeof data.website === 'string' && data.website.trim() !== '') return json({ success: true })
  if (typeof data.elapsedMs === 'number' && data.elapsedMs < MIN_FILL_MS) return json({ success: true })

  if (isRateLimited(clientIp(request))) return json({ success: false }, 429)

  const name = line(data.name, 100)
  const email = line(data.email, 254)
  if (!name || !EMAIL_PATTERN.test(email)) return json({ success: false }, 400)

  const isGeneral = data.contactType === 'general'
  let subject: string
  let body: string

  if (isGeneral) {
    const message = text(data.message, 5000)
    if (message.length < 10) return json({ success: false }, 400)

    subject = `Neue Kontaktnachricht von ${name}`
    body = [
      `Neue Kontaktnachricht von ${name} (${email})`,
      '',
      '=== Nachricht ===',
      message,
      '',
      '---',
      'Gesendet über das Kontaktformular',
    ].join('\n')
  } else {
    const scope = pick(data.scope, SCOPES)
    if (!scope) return json({ success: false }, 400)

    const field = (label: string, value: string) =>
      `=== ${label} ===\n${value || 'Nicht angegeben'}\n`

    subject = `Neue Projektanfrage von ${name}`
    body = [
      `Neue Projektanfrage von ${name} (${email})`,
      '',
      field('Projekt-Umfang', scope),
      field('Stil', pick(data.style, STYLES)),
      field('Farbschema', pickMany(data.colors, COLORS).join(', ')),
      field('Schrift', pick(data.fonts, FONTS)),
      field('Ziele', pickMany(data.goal, GOALS).join(', ')),
      field('Zielgruppe', pick(data.targetAudience, AUDIENCES)),
      field('Update-Häufigkeit', pick(data.updateFrequency, FREQUENCIES)),
      field('Zeitplan', pick(data.timeline, TIMELINES)),
      field('Paket', pick(data.budget, BUDGETS)),
      field('Was macht dich besonders?', text(data.usp, 2000)),
      field('Beispielseiten', text(data.exampleSites, 1000)),
      '---',
      'Gesendet über den Fragebogen',
    ].join('\n')
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Kontaktformular: SMTP-Zugang ist nicht konfiguriert')
    return json({ success: false }, 500)
  }

  const port = Number(SMTP_PORT) || 587
  const secure = port === 465

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure,
      // Im Betrieb nie ohne Verschluesselung anmelden. Lokal darf ein
      // Test-Postfach ohne TLS antworten.
      requireTLS: !secure && process.env.NODE_ENV === 'production',
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

    await transporter.sendMail({
      from: SMTP_FROM || SMTP_USER,
      to: site.email,
      replyTo: { name, address: email },
      subject,
      text: body,
    })
  } catch (error) {
    console.error('Kontaktformular: Versand fehlgeschlagen', error)
    return json({ success: false }, 500)
  }

  return json({ success: true })
}
