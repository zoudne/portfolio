"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Globe, BookOpen, Heart, Trophy, GraduationCap, Briefcase, ZoomIn } from "lucide-react"
import Image from "next/image"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

interface ExpertiseSectionProps {
  language: "ar" | "en"
}

export function ExpertiseSection({ language }: ExpertiseSectionProps) {
  const content = {
    ar: {
      title: "الخبرات والمهارات",
      qualifications: {
        title: "المؤهلات الأكاديمية",
        items: [
          {
            year: "2024",
            degree: "ماجستير هندسة الكمبيوتر / تخصص الذكاء الاصطناعي",
            location: "تركيا",
            image: "/images/diploma-computer-engineering.jpg",
          },
          {
            year: "2022",
            degree: "ماجستير في العلوم المالية والمصرفية",
            location: "تركيا",
            image: "/images/Master in Financial and Banking Sciences.jpeg",
          },
          {
            year: "2016",
            degree: "بكالوريوس هندسة البرمجيات",
            location: "الأردن",
            images: [
              "/images/achievements/zarqaa-graduation.JPG",
              "/images/Bachelor in Software Engineering.jpeg",
            ],
          },
          {
            year: "2008",
            degree: "دبلوم مساعد مجاز في الهندسة المعلوماتية",
            location: "سوريا",
            image: "/images/Associate Diploma in Computer Engineering.jpeg",
          },
        ],
      },
      languages: {
        title: "اللغات",
        items: [
          { name: "العربية (لغة أم)" },
          { name: "الإنجليزية" },
          {
            name: "التركية (مستوى C1)",
            image: "/images/tomer.jpeg",
          },
        ],
      },
      experience: {
        title: "الخبرات العملية",
        items: [
          {
            period: "2019 – 2026",
            role: "خبرة سبع سنوات في التسويق، المدير التنفيذي",
            company: "شركة زودني للحلول الذكية",
            image: "/images/experience/ceo.jpg",
          },
          {
            period: "2019",
            role: "محاضر برمجة تطبيقات",
            company: "جامعة إربد الأهلية – الأردن",
            image: "/images/جامعة اربد الاهلية - محاضر برمجة تطبيقات.jpeg",
          },
          { period: "2018", role: "محاضر مادة برمجة أندرويد متقدمة", company: "جامعة الزرقاء – الأردن", image: "/images/experience/Advanced Android Programming Lecturer.png" },
          {
            period: "2015 – 2019",
            role: "مبرمج تطبيقات جوال",
            company: "شركة نور الأقمار – الأردن",
            image: "/images/Mobile Application Developer.jpeg",
          },
          {
            period: "2014 – 2021",
            role: "مسؤول الامتثال وإدارة المخاطر",
            company: "جمعية الجسد الواحد الخيرية – الأردن",
            image: "/images/aljasad alwahed charity.jpeg",
          },
          { period: "2013 – 2015", role: "مسؤول علاقات عامة", company: "جمعية هيئة شام الخيرية – الأردن", image: "/images/experience/pr.jpg" },
          {
            period: "2009 – 2011",
            role: "محاضر أكاديمي",
            company: "معهد تقنيات الحاسوب – سوريا",
            image: "/images/Academic Lecturer.jpeg",
          },
        ],
      },
      training: {
        title: "الدورات التدريبية",
        items: [
          { title: "إدارة الموارد البشرية", image: "/images/Human Resources Management.jpeg" },
          {
            title: "الامتثال والتدقيق وإدارة المخاطر",
            image: "/images/risk management.jpeg",
          },
          { title: "إدارة المشاريع البرمجية" },
          { title: "التسويق وبناء العلامة التجارية" },
          { title: "دورة التصوير الفوتوغرافي", image: "/images/Photography.jpeg" },
        ],
      },
      volunteer: {
        title: "الأعمال التطوعية",
        items: [
          { title: "جمعية الجسد الواحد الخيرية – الأردن" },
          { title: "جمعية نماء الخيرية – الكويت" },
          { title: "جمعية نفع الخيرية – الكويت" },
          { title: "جمعية إنسان – تركيا" },
        ],
      },
      interests: {
        title: "الاهتمامات والهوايات",
        items: ["لعبة الشطرنج (بطل دولي)", "التصوير الجرافيكي"],
        chessImage: "/images/achievements/chess.jpg",
      },
    },
    en: {
      title: "Expertise & Skills",
      qualifications: {
        title: "Academic Qualifications",
        items: [
          {
            year: "2024",
            degree: "Master in Computer Engineering / AI Specialization",
            location: "Turkey",
            image: "/images/diploma-computer-engineering.jpg",
          },
          {
            year: "2022",
            degree: "Master in Financial and Banking Sciences",
            location: "Turkey",
            image: "/images/Master in Financial and Banking Sciences.jpeg",
          },
          {
            year: "2016",
            degree: "Bachelor in Software Engineering",
            location: "Jordan",
            images: [
              "/images/achievements/zarqaa-graduation.JPG",
              "/images/Bachelor in Software Engineering.jpeg",
            ],
          },
          {
            year: "2008",
            degree: "Associate Diploma in Computer Engineering",
            location: "Syria",
            image: "/images/Associate Diploma in Computer Engineering.jpeg",
          },
        ],
      },
      languages: {
        title: "Languages",
        items: [
          { name: "Arabic (Native)" },
          { name: "English" },
          {
            name: "Turkish (C1)",
            image: "/images/tomer.jpeg",
          },
        ],
      },
      experience: {
        title: "Professional Experience",
        items: [
          {
            period: "2019 – 2026",
            role: "Seven years of experience in marketing — Chief Executive Officer",
            company: "Zawedni Smart Solutions",
            image: "/images/experience/ceo.jpg",
          },
          {
            period: "2019",
            role: "Application Programming Lecturer",
            company: "Irbid National University – Jordan",
            image: "/images/جامعة اربد الاهلية - محاضر برمجة تطبيقات.jpeg",
          },
          { period: "2018", role: "Advanced Android Programming Lecturer", company: "Zarqa University – Jordan", image: "/images/experience/Advanced Android Programming Lecturer.png" },
          {
            period: "2015 – 2019",
            role: "Mobile Application Developer",
            company: "Noor Al-Aqmar Company – Jordan",
            image: "/images/Mobile Application Developer.jpeg",
          },
          {
            period: "2014 – 2021",
            role: "Compliance and Risk Management Officer",
            company: "Al-Jasad Al-Wahed Charity Association – Jordan",
            image: "/images/aljasad alwahed charity.jpeg",
          },
          { period: "2013 – 2015", role: "Public Relations Officer", company: "Sham Charitable Society – Jordan", image: "/images/experience/pr.jpg" },
          {
            period: "2009 – 2011",
            role: "Academic Lecturer",
            company: "Computer Technology Institute – Syria",
            image: "/images/Academic Lecturer.jpeg",
          },
        ],
      },
      training: {
        title: "Training Courses",
        items: [
          { title: "Human Resources Management", image: "/images/Human Resources Management.jpeg" },
          {
            title: "Compliance, Audit & Risk Management",
            image: "/images/risk management.jpeg",
          },
          { title: "Software Project Management" },
          { title: "Marketing and Brand Building" },
          { title: "Photography Course", image: "/images/Photography.jpeg" },
        ],
      },
      volunteer: {
        title: "Volunteer Work",
        items: [
          { title: "One Body Charitable Society – Jordan" },
          { title: "Namaa Charitable Society – Kuwait" },
          { title: "Nafa Charitable Society – Kuwait" },
          { title: "Insan Society – Turkey" },
        ],
      },
      interests: {
        title: "Interests & Hobbies",
        items: ["Chess (International Champion)", "Graphic Photography"],
        chessImage: "/images/achievements/chess.jpg",
      },
    },
  }

  const sectionIcons = {
    qualifications: GraduationCap,
    languages: Globe,
    experience: Briefcase,
    training: BookOpen,
    volunteer: Heart,
    interests: Trophy,
  }

  return (
    <section className="py-20 bg-background overflow-x-clip">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-balance">{content[language].title}</h2>

          <div className="max-w-6xl mx-auto space-y-12">
            {/* Qualifications */}
            <motion.div
              initial={{ opacity: 0, x: language === "ar" ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{content[language].qualifications.title}</h3>
                </div>
                <div className="space-y-4">
                  {content[language].qualifications.items.map((item, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <Badge variant="secondary" className="shrink-0">
                        {item.year}
                      </Badge>
                      <div className="flex-1 space-y-2">
                        <div>
                          <p className="font-semibold">{item.degree}</p>
                          <p className="text-sm text-muted-foreground">{item.location}</p>
                        </div>
                        {(() => {
                          const imgs =
                            "images" in item && item.images?.length
                              ? item.images
                              : "image" in item && item.image
                                ? [item.image]
                                : []
                          return imgs.map((src, imgIndex) => (
                            <Dialog key={`${index}-${imgIndex}`}>
                              <DialogTrigger asChild>
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.98 }}
                                  whileInView={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.4 }}
                                  viewport={{ once: true }}
                                  className="relative rounded-lg overflow-hidden shadow-md cursor-pointer group w-full max-w-xl"
                                >
                                  <Image
                                    src={src}
                                    alt={item.degree}
                                    width={1200}
                                    height={800}
                                    className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                                  />
                                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                                    <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                  </div>
                                </motion.div>
                              </DialogTrigger>
                              <DialogContent className="max-w-7xl w-[95vw] p-0 bg-transparent border-0">
                                <div className="relative w-full">
                                  <Image src={src} alt={item.degree} width={1920} height={1280} className="w-full h-auto rounded-lg" />
                                </div>
                              </DialogContent>
                            </Dialog>
                          ))
                        })()}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, x: language === "ar" ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden p-6 sm:p-8 bg-gradient-to-br from-secondary/5 to-primary/5 border-secondary/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-secondary/10">
                    <Globe className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold">{content[language].languages.title}</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {content[language].languages.items.map((lang, index) => (
                    <div
                      key={index}
                      className={`rounded-xl border border-secondary/20 bg-card/50 p-4 ${
                        lang.image ? "sm:col-span-3" : ""
                      }`}
                    >
                      <Badge variant="outline" className="text-base py-2 px-4 mb-3">
                        {lang.name}
                      </Badge>
                      {lang.image ? (
                        <Dialog>
                          <DialogTrigger asChild>
                            <button
                              type="button"
                              className="relative block w-full rounded-lg overflow-hidden bg-background/40 cursor-pointer group ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                            >
                              <Image
                                src={lang.image}
                                alt={lang.name}
                                width={1400}
                                height={1000}
                                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                <ZoomIn className="w-9 h-9 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
                              </div>
                            </button>
                          </DialogTrigger>
                          <DialogContent className="max-w-7xl w-[95vw] p-0 bg-transparent border-0">
                            <div className="relative w-full">
                              <Image
                                src={lang.image}
                                alt={lang.name}
                                width={1920}
                                height={1280}
                                className="w-full h-auto rounded-lg"
                              />
                            </div>
                          </DialogContent>
                        </Dialog>
                      ) : null}
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{content[language].experience.title}</h3>
                </div>
                <div className="space-y-6">
                  {content[language].experience.items.map((item, index) => (
                    <div key={index} className="border-s-2 border-secondary ps-6 relative">
                      <div className="absolute -start-2 top-0 w-4 h-4 rounded-full bg-secondary" />
                      <Badge variant="secondary" className="mb-2">
                        {item.period}
                      </Badge>
                      <p className="font-semibold text-lg">{item.role}</p>
                      <p className="text-muted-foreground mb-3">{item.company}</p>

                      {item.image && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <motion.div
                              initial={{ opacity: 0, scale: 0.98 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.4 }}
                              viewport={{ once: true }}
                              className="relative rounded-lg overflow-hidden shadow-md cursor-pointer group w-full max-w-2xl"
                            >
                              <Image
                                src={item.image}
                                alt={`${item.role} - ${item.company}`}
                                width={1200}
                                height={800}
                                className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                                onError={(e) => {
                                  const el = e.target as HTMLImageElement
                                  el.style.display = "none"
                                }}
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                              </div>
                            </motion.div>
                          </DialogTrigger>
                          <DialogContent className="max-w-7xl w-[95vw] p-0 bg-transparent border-0">
                            <div className="relative w-full">
                              <Image
                                src={item.image}
                                alt={`${item.role} - ${item.company}`}
                                width={1920}
                                height={1280}
                                className="w-full h-auto rounded-lg"
                              />
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Training — full-width certificate gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden p-5 sm:p-8 bg-gradient-to-br from-secondary/5 to-primary/5 border-secondary/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-secondary/10">
                    <BookOpen className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold">{content[language].training.title}</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {content[language].training.items.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      viewport={{ once: true }}
                      className={`rounded-xl border border-secondary/20 bg-card/50 overflow-hidden flex flex-col ${
                        item.image ? "" : "justify-center min-h-[4.5rem] px-4 py-3"
                      }`}
                    >
                      <div className="flex items-start gap-2.5 px-3 pt-3 pb-2">
                        <div className="w-2 h-2 rounded-full bg-secondary mt-2 shrink-0" aria-hidden />
                        <p className="font-semibold text-sm sm:text-base leading-snug text-pretty">{item.title}</p>
                      </div>
                      {item.image ? (
                        <Dialog>
                          <DialogTrigger asChild>
                            <button
                              type="button"
                              className="relative mt-auto w-full aspect-[4/3] bg-background/30 cursor-pointer group ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                            >
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
                              </div>
                            </button>
                          </DialogTrigger>
                          <DialogContent className="max-w-7xl w-[95vw] p-0 bg-transparent border-0">
                            <div className="relative w-full">
                              <Image
                                src={item.image}
                                alt={item.title}
                                width={1920}
                                height={1280}
                                className="w-full h-auto rounded-lg"
                              />
                            </div>
                          </DialogContent>
                        </Dialog>
                      ) : null}
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Volunteer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold">{content[language].volunteer.title}</h3>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {content[language].volunteer.items.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 rounded-lg border border-primary/15 bg-card/40 px-4 py-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-gradient-to-br from-secondary/5 to-primary/5 border-secondary/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-secondary/10">
                    <Trophy className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold">{content[language].interests.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3 mb-4">
                  {content[language].interests.items.map((item, index) => (
                    <Badge key={index} variant="outline" className="text-base py-2 px-4">
                      {item}
                    </Badge>
                  ))}
                </div>
                {content[language].interests.chessImage && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        viewport={{ once: true }}
                        className="relative rounded-lg overflow-hidden shadow-md cursor-pointer group w-full max-w-2xl"
                      >
                        <Image
                          src={content[language].interests.chessImage}
                          alt={language === "ar" ? "إنجاز الشطرنج" : "Chess Achievement"}
                          width={1600}
                          height={1067}
                          className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                          <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </motion.div>
                    </DialogTrigger>
                    <DialogContent className="max-w-7xl w-[95vw] p-0 bg-transparent border-0">
                      <div className="relative w-full">
                        <Image
                          src={content[language].interests.chessImage}
                          alt={language === "ar" ? "إنجاز الشطرنج" : "Chess Achievement"}
                          width={1920}
                          height={1280}
                          className="w-full h-auto rounded-lg"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
