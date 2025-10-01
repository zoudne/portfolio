"use client"

import { Mail, Linkedin, Github, Twitter } from "lucide-react"

interface FooterProps {
  language: "ar" | "en"
}

export function Footer({ language }: FooterProps) {
  const content = {
    ar: {
      rights: "© 2025 مختار الفالوجي. جميع الحقوق محفوظة.",
      contact: "تواصل معي",
    },
    en: {
      rights: "© 2025 Mokhtar Alfalouji. All rights reserved.",
      contact: "Get in Touch",
    },
  }

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          <h3 className="text-xl font-semibold">{content[language].contact}</h3>

          <div className="flex gap-4">
            <a
              href="mailto:contact@example.com"
              className="p-3 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-primary/20 hover:bg-primary/30 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-secondary-foreground/80">{content[language].rights}</p>
        </div>
      </div>
    </footer>
  )
}
