import { apiResponse, projectsData } from '@/lib/public-api'

export const dynamic = 'force-static'

/** Veroeffentlichte Projekte, siehe lib/public-api.ts. */
export function GET() {
  return apiResponse(projectsData())
}
