import { apiCatalog, apiCatalogContentType, apiUrls } from '@/lib/public-api'

export const dynamic = 'force-static'

/**
 * API-Katalog nach RFC 9727. Auch eine HEAD-Anfrage muss einen Link mit
 * rel="api-catalog" liefern, deshalb der Link-Header.
 */
export function GET() {
  return new Response(JSON.stringify(apiCatalog(), null, 2), {
    headers: {
      'Content-Type': apiCatalogContentType,
      'Access-Control-Allow-Origin': '*',
      Link: `<${apiUrls.catalog}>; rel="api-catalog"`,
    },
  })
}
