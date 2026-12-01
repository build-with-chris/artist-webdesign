import { apiResponse, packagesData } from '@/lib/public-api'

export const dynamic = 'force-static'

/** Pakete und Preise, siehe lib/public-api.ts. */
export function GET() {
  return apiResponse(packagesData())
}
