'use client'

import { createContext, useContext, useEffect, useSyncExternalStore, ReactNode } from 'react'

type Language = 'de' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const STORAGE_KEY = 'aw-language'
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener('storage', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onChange)
  }
}

/**
 * Deutsch ist die Grundsprache. Englisch gibt es nur, wenn jemand es
 * selbst gewaehlt hat.
 *
 * Frueher sprang die Seite bei englischer Browsersprache von allein um.
 * Suchmaschinen rendern mit englischer Browsersprache und bekamen dadurch
 * die englische Fassung zu sehen, obwohl die Seite deutsch ausgeliefert
 * und fuer deutsche Suchen gedacht ist.
 */
function readStoredLanguage(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'de'
  } catch {
    return 'de'
  }
}

// Auf dem Server und beim ersten Rendern im Browser immer Deutsch, damit
// das ausgelieferte HTML und das hydrierte HTML uebereinstimmen.
const serverLanguage = (): Language => 'de'

function storeLanguage(lang: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Privater Modus ohne Speicher: Die Wahl gilt dann nur bis zum Neuladen.
  }
  listeners.forEach((notify) => notify())
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, readStoredLanguage, serverLanguage)

  // Das lang-Attribut mitziehen, damit Screenreader die richtige Sprache
  // vorlesen.
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = (lang: Language) => storeLanguage(lang)
  const toggleLanguage = () => storeLanguage(language === 'de' ? 'en' : 'de')

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
