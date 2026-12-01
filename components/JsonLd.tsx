/**
 * Bettet strukturierte Daten ein.
 *
 * Das "<" wird maskiert. Sonst koennte ein Text mit "</script>" das Tag
 * vorzeitig schliessen und alles Folgende als HTML ausfuehren.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
