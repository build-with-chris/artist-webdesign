import { site } from './site'
import { draftOffer, fullName, packages } from './packages'
import { projects } from './projects'
import { careSummary, draftSummary, pages, processSummary } from './agents'

/**
 * Oeffentliche Lese-API unter /api/v1 fuer Agenten und andere Programme.
 *
 * Nur lesend, ohne Schluessel, mit denselben Daten wie die Website. Alle
 * Antworten werden beim Build erzeugt. Texte stehen auf Deutsch und
 * Englisch nebeneinander, weil statische Antworten keinen Sprachparameter
 * auswerten koennen.
 *
 * Gefunden wird die API ueber /.well-known/api-catalog (RFC 9727).
 */

export const apiBase = `${site.url}/api/v1`

export const apiUrls = {
  packages: `${apiBase}/packages`,
  projects: `${apiBase}/projects`,
  contact: `${apiBase}/contact`,
  status: `${apiBase}/status`,
  openapi: `${apiBase}/openapi.json`,
  docs: `${apiBase}/docs`,
  catalog: `${site.url}/.well-known/api-catalog`,
} as const

/** Jede Antwort darf auch aus fremden Browser-Werkzeugen gelesen werden. */
export function apiResponse(body: unknown, contentType = 'application/json') {
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': contentType, 'Access-Control-Allow-Origin': '*' },
  })
}

export function packagesData() {
  return {
    currency: 'EUR',
    packages: packages.map((pkg) => ({
      id: pkg.id,
      name: fullName(pkg),
      price: pkg.amount,
      billing: pkg.cadence ? 'monthly' : 'once',
      addon: Boolean(pkg.addon),
      summary: pkg.tagline,
      includes: pkg.features,
    })),
    careTerms: careSummary,
    designDraft: { price: draftOffer.amount, summary: draftSummary },
    vatNote: site.vatNote,
    process: processSummary,
    links: { details: pages.services, requestProject: pages.startProject },
  }
}

export function projectsData() {
  return {
    projects: projects.map((p) => ({
      name: p.name,
      url: p.url,
      description: p.description,
      tags: p.tags,
    })),
    links: { overview: pages.portfolio },
  }
}

export function contactData() {
  return {
    name: site.name,
    owner: site.owner,
    email: site.email,
    phone: site.phone,
    whatsapp: site.phone,
    address: {
      street: site.street,
      postalCode: site.postalCode,
      city: site.city,
      country: site.country,
    },
    replyTime: { de: 'In der Regel am selben Tag.', en: 'Usually on the same day.' },
    links: { contactForm: pages.contact, projectQuestionnaire: pages.startProject },
  }
}

/** Format nach draft-inadarei-api-health-check (application/health+json). */
export function statusData() {
  return {
    status: 'pass',
    version: '1',
    description: `${site.name}: Lese-API für Pakete, Projekte und Kontakt`,
  }
}

const text = { $ref: '#/components/schemas/Text' }
const links = (...names: string[]) => ({
  type: 'object',
  properties: Object.fromEntries(names.map((n) => [n, { type: 'string', format: 'uri' }])),
  required: names,
})

const endpoints = [
  {
    path: '/packages',
    operationId: 'getPackages',
    summary: 'Pakete und Preise',
    description:
      'Website packages with prices in euros, what each includes, the design draft and the process. Prices are final, no VAT is charged.',
    schema: 'Packages',
  },
  {
    path: '/projects',
    operationId: 'getProjects',
    summary: 'Projekte',
    description: 'Published websites built by Artist Webdesign, with live URL and description.',
    schema: 'Projects',
  },
  {
    path: '/contact',
    operationId: 'getContact',
    summary: 'Kontaktwege',
    description: 'Email, phone and WhatsApp, postal address, contact form and project questionnaire.',
    schema: 'Contact',
  },
  {
    path: '/status',
    operationId: 'getStatus',
    summary: 'Status',
    description: 'Health check of this API.',
    schema: 'Status',
    contentType: 'application/health+json',
  },
] as const

/** OpenAPI-Beschreibung (service-desc im Katalog). */
export function openApi() {
  return {
    openapi: '3.1.0',
    info: {
      title: `${site.name} API`,
      version: '1.0.0',
      description:
        'Read-only public API with the same data as the website: packages and prices, published projects and contact details. No authentication, CORS open.',
      contact: { name: site.owner, email: site.email, url: site.url },
    },
    servers: [{ url: apiBase }],
    externalDocs: { description: 'Documentation', url: apiUrls.docs },
    paths: Object.fromEntries(
      endpoints.map((e) => [
        e.path,
        {
          get: {
            operationId: e.operationId,
            summary: e.summary,
            description: e.description,
            responses: {
              '200': {
                description: e.summary,
                content: {
                  ['contentType' in e ? e.contentType : 'application/json']: {
                    schema: { $ref: `#/components/schemas/${e.schema}` },
                  },
                },
              },
            },
          },
        },
      ])
    ),
    components: {
      schemas: {
        Text: {
          type: 'object',
          description: 'The same text in German and English.',
          properties: { de: { type: 'string' }, en: { type: 'string' } },
          required: ['de', 'en'],
        },
        Package: {
          type: 'object',
          properties: {
            id: { type: 'string', enum: packages.map((p) => p.id) },
            name: { type: 'string' },
            price: { type: 'number', description: 'Price in euros.' },
            billing: { type: 'string', enum: ['once', 'monthly'] },
            addon: {
              type: 'boolean',
              description: 'Monthly hosting and maintenance plan. Every website comes with exactly one of them, they are not sold on their own.',
            },
            summary: text,
            includes: { type: 'array', items: text },
          },
          required: ['id', 'name', 'price', 'billing', 'addon', 'summary', 'includes'],
        },
        Packages: {
          type: 'object',
          properties: {
            currency: { type: 'string', const: 'EUR' },
            packages: { type: 'array', items: { $ref: '#/components/schemas/Package' } },
            careTerms: text,
            designDraft: {
              type: 'object',
              properties: { price: { type: 'number' }, summary: text },
              required: ['price', 'summary'],
            },
            vatNote: text,
            process: text,
            links: links('details', 'requestProject'),
          },
          required: ['currency', 'packages', 'careTerms', 'designDraft', 'vatNote', 'process', 'links'],
        },
        Project: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            url: { type: 'string', format: 'uri' },
            description: text,
            tags: { type: 'array', items: { type: 'string' } },
          },
          required: ['name', 'url', 'description', 'tags'],
        },
        Projects: {
          type: 'object',
          properties: {
            projects: { type: 'array', items: { $ref: '#/components/schemas/Project' } },
            links: links('overview'),
          },
          required: ['projects', 'links'],
        },
        Contact: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            owner: { type: 'string' },
            email: { type: 'string', format: 'email' },
            phone: { type: 'string', description: 'E.164 format.' },
            whatsapp: { type: 'string', description: 'E.164 format.' },
            address: {
              type: 'object',
              properties: {
                street: { type: 'string' },
                postalCode: { type: 'string' },
                city: { type: 'string' },
                country: { type: 'string', description: 'ISO 3166-1 alpha-2.' },
              },
              required: ['street', 'postalCode', 'city', 'country'],
            },
            replyTime: text,
            links: links('contactForm', 'projectQuestionnaire'),
          },
          required: ['name', 'owner', 'email', 'phone', 'whatsapp', 'address', 'replyTime', 'links'],
        },
        Status: {
          type: 'object',
          properties: {
            status: { type: 'string', enum: ['pass', 'warn', 'fail'] },
            version: { type: 'string' },
            description: { type: 'string' },
          },
          required: ['status'],
        },
      },
    },
  }
}

/** Doku fuer Menschen (service-doc im Katalog). */
export function apiDocs(): string {
  return [
    `# ${site.name} API`,
    '',
    'Eine kleine, öffentliche Lese-API mit denselben Daten wie die Website: Pakete und Preise, veröffentlichte Projekte und Kontaktwege. Ohne Anmeldung und ohne Schlüssel. Alle Antworten sind JSON, Texte stehen auf Deutsch und Englisch nebeneinander.',
    '',
    '## Adressen',
    '',
    ...endpoints.map((e) => `- \`GET ${apiBase}${e.path}\`: ${e.summary}`),
    '',
    '## Maschinenlesbar',
    '',
    `- OpenAPI 3.1: ${apiUrls.openapi}`,
    `- API-Katalog (RFC 9727): ${apiUrls.catalog}`,
    '',
    '## Hinweise',
    '',
    '- Die Daten ändern sich selten. Sie werden mit jeder neuen Version der Website erzeugt.',
    `- Anfragen und Nachrichten gehen nicht über diese API, sondern über ${pages.startProject} oder ${pages.contact}.`,
    `- Fragen zur API: ${site.email}`,
    '',
  ].join('\n')
}

/** Der Katalog selbst (RFC 9727, Linkset nach RFC 9264). */
export function apiCatalog() {
  return {
    linkset: [
      {
        anchor: apiBase,
        'service-desc': [{ href: apiUrls.openapi, type: 'application/vnd.oai.openapi+json' }],
        'service-doc': [{ href: apiUrls.docs, type: 'text/markdown' }],
        status: [{ href: apiUrls.status, type: 'application/health+json' }],
        item: endpoints.map((e) => ({ href: `${apiBase}${e.path}` })),
      },
    ],
  }
}

export const apiCatalogContentType =
  'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"'
