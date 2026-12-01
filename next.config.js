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

// Seiten mit Markdown-Fassung. Muss zu routes in lib/site.ts passen, die
// Markdown-Route prueft dagegen und antwortet sonst mit 404.
const pagePattern = [
  'services',
  'portfolio',
  'process',
  'about',
  'start-project',
  'contact',
  'imprint',
  'privacy',
].join('|')

// KI-Agenten koennen dieselbe Adresse als Markdown anfordern. Browser
// schicken text/markdown nie mit, fuer sie bleibt alles beim Alten.
const wantsMarkdown = [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }]

// Verweise im Antwortkopf (RFC 8288), damit Agenten ohne HTML zu lesen
// die Kurzfassung, den KI-Katalog, den API-Katalog und die Markdown-Fassung
// finden.
const agentLinks = (markdownPath) =>
  [
    `<${markdownPath}>; rel="alternate"; type="text/markdown"`,
    '</llms.txt>; rel="describedby"; type="text/plain"',
    '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json"',
    '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  ].join(', ')

const nextConfig = {
  poweredByHeader: false,
  images: {
    // Die Bilder liegen schon in passender Groesse als WebP vor.
    unoptimized: true,
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/', headers: [{ key: 'Link', value: agentLinks('/index.md') }] },
      {
        source: `/:page(${pagePattern})`,
        headers: [{ key: 'Link', value: agentLinks('/:page.md') }],
      },
    ]
  },
  async rewrites() {
    return {
      // Vor den fertigen Seiten pruefen, sonst gewinnt immer das HTML.
      beforeFiles: [
        { source: '/', has: wantsMarkdown, destination: '/md' },
        { source: `/:page(${pagePattern})`, has: wantsMarkdown, destination: '/md/:page' },
        { source: '/index.md', destination: '/md' },
        { source: `/:page(${pagePattern}).md`, destination: '/md/:page' },
      ],
    }
  },
}

module.exports = nextConfig
