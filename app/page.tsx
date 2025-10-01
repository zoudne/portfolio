"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ExpertiseSection } from "@/components/expertise-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [language, setLanguage] = useState<"ar" | "en">("ar")

  const toggleLanguage = () => {
    const newLang = language === "ar" ? "en" : "ar"
    setLanguage(newLang)

    // Update HTML attributes
    document.documentElement.lang = newLang
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr"
  }

  return (
    <main className="min-h-screen">
      <Header language={language} onToggleLanguage={toggleLanguage} />
      <HeroSection language={language} />
      <AboutSection language={language} />
      <ExpertiseSection language={language} />
      <Footer language={language} />
    </main>
  )
}
