'use client'

import { ReactNode, useEffect } from 'react'
import Navigation from './Navigation'
import Footer from './Footer'
import { LanguageProvider, useLanguage } from './LanguageProvider'
import AgentTools from './AgentTools'
import { captureAttribution } from '@/lib/attribution'

function LayoutContent({ children }: { children: ReactNode }) {
  const { language, toggleLanguage } = useLanguage()

  return (
    <>
      <a href="#main" className="skip-link">
        {language === 'de' ? 'Zum Inhalt springen' : 'Skip to content'}
      </a>
      <Navigation language={language} onLanguageToggle={toggleLanguage} />
      <main id="main">{children}</main>
      <Footer language={language} />
    </>
  )
}

export default function ClientLayout({ children }: { children: ReactNode }) {
  // Dieses Layout bleibt beim Seitenwechsel stehen. Der Effekt laeuft also
  // genau einmal pro Besuch, auf der Seite, auf der jemand angekommen ist.
  useEffect(() => {
    captureAttribution()
  }, [])

  return (
    <LanguageProvider>
      <AgentTools />
      <LayoutContent>{children}</LayoutContent>
    </LanguageProvider>
  )
}
