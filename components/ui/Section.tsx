/**
 * Rhythmus-Bausteine. Sie halten Innenabstaende, Textbreiten und die
 * Anordnung von Eyebrow, Ueberschrift und Fliesstext ueber alle Seiten
 * hinweg gleich.
 */

interface SectionProps {
  children: React.ReactNode
  id?: string
  /** sunk setzt die Flaeche eine Stufe tiefer ab. */
  tone?: 'base' | 'sunk'
  className?: string
}

export function Section({ children, id, tone = 'base', className = '' }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-20 md:py-28 ${tone === 'sunk' ? 'bg-surface-sunk' : ''} ${className}`}
    >
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  )
}

/**
 * Die kleine Zeile ueber einer Ueberschrift.
 *
 * Gesetzt in der Kursiven der Ueberschriftenschrift, in normaler
 * Schreibweise. Vorher stand hier ein Strich mit gesperrten Versalien,
 * so wie auf jeder zweiten Vorlage. Die Kursive gehoert zur Schrift der
 * Seite und liest sich wie eine Randnotiz statt wie ein Etikett.
 */
export function Eyebrow({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p className={`mb-3 font-display text-[1.15rem] italic leading-tight text-brand ${className}`}>
      {children}
    </p>
  )
}

interface HeaderProps {
  eyebrow?: string
  title: React.ReactNode
  lead?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = 'left',
  className = '',
}: HeaderProps) {
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-display-md font-normal text-ink">{title}</h2>
      {lead && (
        <p className={`mt-5 text-lead text-ink-secondary ${centered ? 'mx-auto max-w-2xl' : 'max-w-prose'}`}>
          {lead}
        </p>
      )}
    </div>
  )
}
