/**
 * Der kleine offene Ring vor einem Stichpunkt.
 *
 * Er steht ueberall dort, wo sonst ein Haken stuende. Der Ring ist das
 * Cyr Wheel, mit dem ich auf der Buehne stehe, und damit das eine
 * Zeichen auf dieser Seite, das es so nur hier gibt.
 *
 * Die Zeile muss ein flex-Container mit items-start sein. Der Abstand
 * nach oben rechnet sich aus der Zeilenhoehe (1lh), damit der Ring bei
 * jedem Durchschuss mittig vor der ersten Zeile sitzt.
 */
export default function Ring({
  filled = false,
  center = false,
  className = '',
}: {
  /** Gefuellt zeigt der Ring eine getroffene Auswahl an. */
  filled?: boolean
  /** Fuer Zeilen mit items-center: ohne den Abstand nach oben. */
  center?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={`h-2 w-2 shrink-0 rounded-full border-[1.5px] border-brand transition-colors duration-200 ${
        center ? '' : 'mt-[calc((1lh_-_0.5rem)_/_2)]'
      } ${filled ? 'bg-brand' : ''} ${className}`}
    />
  )
}
