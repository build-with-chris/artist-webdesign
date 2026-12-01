import { apiResponse, contactData } from '@/lib/public-api'

export const dynamic = 'force-static'

/** Kontaktwege, siehe lib/public-api.ts. */
export function GET() {
  return apiResponse(contactData())
}
