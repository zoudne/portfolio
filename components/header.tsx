"use client"

import { Mail, Phone } from "lucide-react"
import { LanguageToggle } from "./language-toggle"

interface HeaderProps {
  language: "ar" | "en"
  onToggleLanguage: () => void
}

export function Header({ language, onToggleLanguage }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Contact Info */}
          <div className="flex items-center gap-6">
            <a
              href="tel:+96560702733"
              className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">+965 6070 2733</span>
            </a>
            <a
              href="mailto:mokhtaralfalouji@gmail.com"
              className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden md:inline">mokhtaralfalouji@gmail.com</span>
            </a>
          </div>

          {/* Language Toggle */}
          <LanguageToggle language={language} onToggle={onToggleLanguage} />
        </div>
      </div>
    </header>
  )
}
