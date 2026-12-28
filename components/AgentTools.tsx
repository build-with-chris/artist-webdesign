'use client'

import { useEffect } from 'react'
import { site } from '@/lib/site'
import { draftOffer, fullName, packages } from '@/lib/packages'
import { projects } from '@/lib/projects'
import { careSummary, draftSummary, pages, processSummary } from '@/lib/agents'
import { languageOf, languageSchema, registerTools, textResult, type AgentTool } from '@/lib/webmcp'

/**
 * Lese-Tools fuer KI-Agenten auf jeder Seite (WebMCP). Sie geben nur
 * zurueck, was ohnehin auf der Seite steht, und aendern nichts.
 * Das Tool zum Ausfuellen des Kontaktformulars sitzt auf der Kontaktseite.
 */
const tools: AgentTool[] = [
  {
    name: 'get_packages',
    title: 'Pakete und Preise',
    description:
      'Website packages offered by Artist Webdesign with prices in euros, what each package includes, the paid design draft, and the process. Prices are final; no VAT is charged.',
    inputSchema: { type: 'object', properties: { language: languageSchema } },
    annotations: { readOnlyHint: true },
    execute: (input) => {
      const lang = languageOf(input)
      return textResult({
        packages: packages.map((pkg) => ({
          id: pkg.id,
          name: fullName(pkg, lang),
          priceEur: pkg.amount,
          price: pkg.price[lang],
          ...(pkg.cadence ? { per: pkg.cadence[lang] } : {}),
          ...(pkg.addon ? { addon: true } : {}),
          summary: pkg.tagline[lang],
          includes: pkg.features.map((f) => f[lang]),
        })),
        careTerms: careSummary[lang],
        designDraft: { priceEur: draftOffer.amount, summary: draftSummary[lang] },
        vatNote: site.vatNote[lang],
        process: processSummary[lang],
        details: pages.services,
        requestProject: pages.startProject,
      })
    },
  },
  {
    name: 'list_projects',
    title: 'Projekte',
    description:
      'Published websites built by Artist Webdesign, with name, live URL, short description and technologies.',
    inputSchema: { type: 'object', properties: { language: languageSchema } },
    annotations: { readOnlyHint: true },
    execute: (input) => {
      const lang = languageOf(input)
      return textResult({
        projects: projects.map((p) => ({
          name: p.name,
          url: p.url,
          description: p.description[lang],
          tags: p.tags,
        })),
        overview: pages.portfolio,
      })
    },
  },
  {
    name: 'get_contact_options',
    title: 'Kontaktwege',
    description:
      'Ways to contact Artist Webdesign: email, phone and WhatsApp, postal address, the contact form and the project questionnaire.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () =>
      textResult({
        name: site.name,
        owner: site.owner,
        email: site.email,
        phoneAndWhatsApp: site.phoneDisplay,
        address: `${site.street}, ${site.postalCode} ${site.city}, Deutschland`,
        contactForm: pages.contact,
        projectQuestionnaire: pages.startProject,
        replyTime: 'Usually on the same day.',
      }),
  },
]

export default function AgentTools() {
  useEffect(() => {
    const controller = new AbortController()
    registerTools(tools, controller.signal)
    return () => controller.abort()
  }, [])

  return null
}
