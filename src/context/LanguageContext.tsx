import { createContext, useContext, useEffect, useState } from "react"

export type Language = "pt" | "en"

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = "portfolio-language"

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "pt"
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === "pt" || stored === "en" ? stored : "pt"
  })

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en"
    window.localStorage.setItem(STORAGE_KEY, language)
  }, [language])

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage: setLanguageState }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
