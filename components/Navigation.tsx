'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from './ui/Icon'
import Wordmark from './ui/Wordmark'
import { ButtonLink } from './ui/Button'

interface NavigationProps {
  language: 'de' | 'en'
  onLanguageToggle: () => void
}

export default function Navigation({ language, onLanguageToggle }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // Das Menue merkt sich, auf welcher Seite es geoeffnet wurde. Wechselt
  // die Seite, auch ueber Zurueck im Browser, ist es damit von selbst zu.
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null)
  const mobileMenuOpen = menuOpenedOn === pathname
  const setMobileMenuOpen = (open: boolean) => setMenuOpenedOn(open ? pathname : null)

  // Die Leiste startet transparent ueber dem Hero und legt sich erst beim
  // Scrollen als Flaeche darueber. Das gibt dem Bild oben mehr Raum.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Hintergrund nicht mitscrollen lassen, solange das Menue offen ist.
  useEffect(() => {
    if (!mobileMenuOpen) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [mobileMenuOpen])

  // Escape schliesst das Menue.
  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpenedOn(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileMenuOpen])

  // Dreht jemand das Tablet quer, uebernimmt die Leiste mit allen Links.
  // Bliebe das Menue dabei offen, waere es zwar unsichtbar, die Seite
  // liesse sich aber nicht mehr scrollen. Die Breite entspricht lg.
  useEffect(() => {
    if (!mobileMenuOpen) return
    const wide = window.matchMedia('(min-width: 1024px)')
    const onChange = () => wide.matches && setMenuOpenedOn(null)
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [mobileMenuOpen])

  // Nur die Startseite beginnt mit einem dunklen Hero. Ueber ihm laeuft
  // die Leiste hell und transparent, ueberall sonst steht sie auf der
  // hellen Grundflaeche und braucht dunkle Schrift.
  const overDarkHero = pathname === '/'

  const t = {
    de: {
      home: 'Start',
      services: 'Leistungen',
      portfolio: 'Projekte',
      process: 'Ablauf',
      about: 'Über mich',
      contact: 'Kontakt',
      cta: 'Projekt starten',
      menu: 'Menü öffnen',
      close: 'Menü schließen',
      switch: 'Switch to English',
    },
    en: {
      home: 'Home',
      services: 'Services',
      portfolio: 'Work',
      process: 'Process',
      about: 'About',
      contact: 'Contact',
      cta: 'Start project',
      menu: 'Open menu',
      close: 'Close menu',
      switch: 'Auf Deutsch wechseln',
    },
  }[language]

  const navLinks = [
    { href: '/services', label: t.services },
    { href: '/portfolio', label: t.portfolio },
    { href: '/process', label: t.process },
    { href: '/about', label: t.about },
    { href: '/contact', label: t.contact },
  ]

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-out ${
          scrolled
            ? 'border-b border-line-subtle bg-surface/90 backdrop-blur-md'
            : overDarkHero
              ? 'zone-dark border-b border-transparent bg-transparent'
              : 'border-b border-transparent bg-transparent'
        }`}
      >
      <nav
        aria-label={language === 'de' ? 'Hauptnavigation' : 'Main navigation'}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8 md:h-[4.5rem]"
      >
        {/* Wortmarke */}
        <Link
          href="/"
          aria-label={language === 'de' ? 'Artist Webdesign, zur Startseite' : 'Artist Webdesign, home'}
        >
          <Wordmark onDark={overDarkHero && !scrolled} />
        </Link>

        {/* Links erst ab lg. Auf Deutsch braucht die Leiste rund 1000 Pixel,
            auf einem Tablet im Hochformat ragte der Knopf aus dem Bild. */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors xl:px-3.5 ${
                  isActive(link.href)
                    ? 'text-ink'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span
                    aria-hidden
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-brand xl:inset-x-3.5"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onLanguageToggle}
            aria-label={t.switch}
            className="rounded-full border border-line-subtle px-3 py-1.5 text-xs font-semibold tracking-wide text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          >
            {language === 'de' ? 'EN' : 'DE'}
          </button>

          <ButtonLink href="/start-project" size="md" arrow className="hidden sm:inline-flex">
            {t.cta}
          </ButtonLink>

          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t.menu}
            aria-expanded={mobileMenuOpen}
            className="-mr-1 flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-brand-wash lg:hidden"
          >
            <Icon name="menu" />
          </button>
        </div>
        </nav>
      </header>

      {/* Vollbildmenue auf Handy und Tablet. Bewusst ausserhalb des header,
          damit inset-0 sich auf das Fenster bezieht und nicht auf die
          Leiste. Hoehe und Rand wie oben, damit nichts springt. */}
      {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            className="grain fixed inset-0 z-[100] flex animate-fade-in flex-col bg-surface lg:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-8 md:h-[4.5rem]">
              <Wordmark />
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label={t.close}
                className="-mr-1 flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-brand-wash"
              >
                <Icon name="close" />
              </button>
            </div>

            {/* Auf einem quer gehaltenen Handy passen nicht alle Links
                untereinander. Dann scrollt dieser Teil, der Knopf zum
                Schliessen bleibt stehen. */}
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
              <nav className="flex flex-1 flex-col justify-center px-5 sm:px-8">
                <ul>
                  {[{ href: '/', label: t.home }, ...navLinks].map((link, idx) => (
                    <li
                      key={link.href}
                      style={{ animationDelay: `${0.04 * idx}s` }}
                      className="animate-fade-up border-b border-line-subtle last:border-0"
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                        className={`flex items-center justify-between py-4 font-display text-2xl transition-colors ${
                          isActive(link.href) ? 'text-brand' : 'text-ink hover:text-brand'
                        }`}
                      >
                        {link.label}
                        <Icon name="arrow-right" size={20} className="opacity-40" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-3 px-5 pb-10 sm:px-8">
                <ButtonLink
                  href="/start-project"
                  size="lg"
                  arrow
                  className="w-full"
                >
                  {t.cta}
                </ButtonLink>
                <p className="text-center text-sm text-ink-muted">
                  {language === 'de'
                    ? 'Antwort in der Regel am selben Tag'
                    : 'Usually answered the same day'}
                </p>
              </div>
            </div>
          </div>
      )}
    </>
  )
}
