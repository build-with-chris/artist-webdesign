import { apiResponse, statusData } from '@/lib/public-api'

export const dynamic = 'force-static'

/** Erreichbarkeit der API (application/health+json). */
export function GET() {
  return apiResponse(statusData(), 'application/health+json')
}
