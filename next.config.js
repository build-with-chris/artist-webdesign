/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV !== 'production'
// Auf Vorschau-Deployments blendet Vercel seine Kommentarleiste ein. Die
// laedt von vercel.live und braucht dort eine Freigabe, im Live-Betrieb nicht.
const isPreview = process.env.VERCEL_ENV === 'preview'
const vercelLive = isPreview ? ' https://vercel.live' : ''

// Die Seite laedt nichts von fremden Servern: Schriften, Bilder und
// Skripte kommen alle von der eigenen Domain. Die Regeln halten das fest,
// damit eingeschleuster Code keine fremden Quellen nachladen kann.
// 'unsafe-inline' bei Skripten braucht Next.js fuer seine eingebetteten
// Startdaten und die strukturierten Daten, solange die Seiten statisch sind.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}${vercelLive}`,
  `style-src 'self' 'unsafe-inline'${vercelLive}`,
  `img-src 'self' data: blob:${vercelLive}`,
  `font-src 'self'${vercelLive}`,
  `connect-src 'self'${isDev ? ' ws: wss:' : ''}${vercelLive}`,
  `frame-src 'self'${vercelLive}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
]

const nextConfig = {
  poweredByHeader: false,
  images: {
    // Die Bilder liegen schon in passender Groesse als WebP vor.
    unoptimized: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

module.exports = nextConfig
