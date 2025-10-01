"use client"

import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"

interface LanguageToggleProps {
  language: "ar" | "en"
  onToggle: () => void
}

export function LanguageToggle({ language, onToggle }: LanguageToggleProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onToggle}
      className="gap-2 bg-background/50 hover:bg-background/80 border-border"
    >
      <Languages className="h-4 w-4" />
      {language === "ar" ? "English" : "العربية"}
    </Button>
  )
}
