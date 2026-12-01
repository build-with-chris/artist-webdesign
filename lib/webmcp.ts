/**
 * WebMCP: Werkzeuge, die ein KI-Agent im Browser direkt aufrufen kann,
 * statt sich durch die Seite zu klicken.
 *
 * Stand 2026-12-01 ein Entwurf der W3C Community Group, kein Standard.
 * Chrome testet es, der Browser in ChatGPT Desktop ruft die Tools auf,
 * Safari lehnt es ab. Fehlt die Schnittstelle, passiert hier nichts.
 * Die Seite funktioniert ohne genauso.
 *
 * Spezifikation: https://webmachinelearning.github.io/webmcp/
 */

export interface ToolResult {
  content: { type: 'text'; text: string }[]
  isError?: boolean
}

export interface AgentTool {
  /** Nur Buchstaben, Ziffern, _ - und Punkt, hoechstens 128 Zeichen. */
  name: string
  title?: string
  description: string
  inputSchema?: Record<string, unknown>
  annotations?: {
    readOnlyHint?: boolean
    consequentialHint?: boolean
    untrustedContentHint?: boolean
  }
  execute: (input: Record<string, unknown>) => ToolResult | Promise<ToolResult>
}

interface ModelContext {
  registerTool: (tool: AgentTool, options?: { signal?: AbortSignal }) => unknown
  /** Nur die alte Fassung unter navigator.modelContext kennt das. */
  unregisterTool?: (name: string) => unknown
}

function modelContext(): ModelContext | undefined {
  // Die Spezifikation haengt die Schnittstelle an document, aeltere
  // Chrome-Versionen hatten sie unter navigator.
  const doc = document as Document & { modelContext?: ModelContext }
  const nav = navigator as Navigator & { modelContext?: ModelContext }
  return doc.modelContext ?? nav.modelContext
}

/**
 * Meldet Tools an. Wird das Signal abgebrochen, verschwinden sie wieder,
 * etwa wenn die Kontaktseite verlassen wird.
 */
export function registerTools(tools: AgentTool[], signal: AbortSignal) {
  const mc = modelContext()
  if (!mc?.registerTool) return

  for (const tool of tools) {
    try {
      Promise.resolve(mc.registerTool(tool, { signal })).catch((error) => {
        if (!signal.aborted) console.warn(`WebMCP: ${tool.name} nicht angemeldet`, error)
      })
    } catch (error) {
      console.warn(`WebMCP: ${tool.name} nicht angemeldet`, error)
      continue
    }
    if (mc.unregisterTool) {
      signal.addEventListener('abort', () => {
        try {
          mc.unregisterTool?.(tool.name)
        } catch {
          // Schon weg, nichts zu tun.
        }
      })
    }
  }
}

/** Antwort im Format, das MCP-Clients erwarten: ein Textblock. */
export function textResult(value: unknown, isError = false): ToolResult {
  const text = typeof value === 'string' ? value : JSON.stringify(value, null, 2)
  return { content: [{ type: 'text', text }], ...(isError ? { isError } : {}) }
}

/** Optionaler Sprachparameter, den alle Lese-Tools teilen. */
export const languageSchema = {
  type: 'string',
  enum: ['de', 'en'],
  description: 'Language of the returned texts: de (German, default) or en (English).',
} as const

export function languageOf(input: Record<string, unknown>): 'de' | 'en' {
  return input.language === 'en' ? 'en' : 'de'
}
