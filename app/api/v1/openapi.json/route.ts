import { apiResponse, openApi } from '@/lib/public-api'

export const dynamic = 'force-static'

/** OpenAPI-Beschreibung der API. */
export function GET() {
  return apiResponse(openApi(), 'application/vnd.oai.openapi+json')
}
