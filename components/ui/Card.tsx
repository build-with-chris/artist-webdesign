interface CardProps {
  children: React.ReactNode
  className?: string
}

/**
 * Bewusst zurueckhaltend: eine helle Flaeche mit feiner Linie, ohne
 * Dauerschatten. Rand und Fuellung sagen "eigenes Objekt", mehr braucht
 * es nicht, sonst wirkt jede Seite wie ein Kachelbrett.
 */
export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-line-subtle bg-surface-raised p-7 sm:p-8 ${className}`}
    >
      {children}
    </div>
  )
}

/** Feld fuer ein Icon am Kartenkopf. */
export function CardIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-md bg-brand-wash text-brand">
      {children}
    </span>
  )
}
