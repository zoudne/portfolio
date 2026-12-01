"use client"

import Image from "next/image"
import { motion } from "framer-motion"

interface HeroSectionProps {
  language: "ar" | "en"
}

export function HeroSection({ language }: HeroSectionProps) {
  const content = {
    ar: {
      name: "مختار الفالوجي",
      title:
        "مهندس برمجيات - ماجستير في الذكاء الاصطناعي وبرمجة التطبيقات وأنظمة الويب",
      subtitle: "خبرة سبع سنوات في التسويق، المدير التنفيذي — شركة زودني للحلول الذكية",
    },
    en: {
      name: "Mokhtar Alfalouji",
      title: "AI Expert & Software Engineering Specialist",
      subtitle: "Seven years in marketing — CEO, Zawedni Smart Solutions",
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16"
        >
          {/* Profile Image - Circular Frame */}
          <div className="relative flex-shrink-0">
            <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 overflow-hidden rounded-full shadow-2xl ring-2 ring-primary/20">
              <Image src="/images/profile.jpeg" alt={content[language].name} fill className="object-cover object-[50%_15%] scale-100 origin-center" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-start max-w-2xl">
            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
            >
              {content[language].name}
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-foreground/90 mb-2"
            >
              {content[language].title}
            </motion.p>

            {/* Decorative Separator Line with Accent Color */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="w-24 h-1 bg-accent rounded-full mb-4"
            />

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-foreground/70"
            >
            </motion.p>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              className="w-1.5 h-1.5 bg-primary rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
