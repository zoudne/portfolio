"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { GraduationCap, Briefcase, Award } from "lucide-react"

interface AboutSectionProps {
  language: "ar" | "en"
}

export function AboutSection({ language }: AboutSectionProps) {
  const content = {
    ar: {
      title: "نبذة عني",
      bio: "ماجستير في هندسة برمجيات وخبير في الذكاء الاصطناعي وبرمجة التطبيقات وأنظمة الويب. ماجستير في هندسة الكمبيوتر وماجستير في العلوم المالية والمصرفية، بخبرة تمتد لأكثر من 10 سنوات في البرمجة، إدارة المشاريع، والحوكمة. محاضر أكاديميًا في عدة جامعات أردنية وسورية. قائد فرق تقنية لتطوير حلول مبتكرة في مجال التطبيقات الذكية. أشغل حاليًا منصب المدير التنفيذي لشركة زودني للحلول الذكية، ومسؤول امتثال في جمعية نفع الخيرية الكويتية.",
      highlights: [
        {
          icon: GraduationCap,
          title: "التعليم",
          description: "ماجستيران في هندسة الكمبيوتر والعلوم المالية",
        },
        {
          icon: Briefcase,
          title: "الخبرة",
          description: "أكثر من 10 سنوات في البرمجة وإدارة المشاريع",
        },
        {
          icon: Award,
          title: "الإنجازات",
          description: "بطل دولي في الشطرنج ومحاضر أكاديمي",
        },
      ],
    },
    en: {
      title: "About Me",
      bio: "Master's in Software Engineering and expert in Artificial Intelligence, application development, and web systems. Master's in Computer Engineering and Master's in Financial and Banking Sciences, with over 10 years of experience in programming, project management, and governance. Academic lecturer at several Jordanian and Syrian universities. Technical team leader developing innovative solutions in smart applications. Currently serving as CEO of Zawedni Smart Solutions and Compliance Officer at Nafa Charitable Society in Kuwait.",
      highlights: [
        {
          icon: GraduationCap,
          title: "Education",
          description: "Two Master's degrees in Computer Engineering and Financial Sciences",
        },
        {
          icon: Briefcase,
          title: "Experience",
          description: "Over 10 years in programming and project management",
        },
        {
          icon: Award,
          title: "Achievements",
          description: "International Chess Champion and Academic Lecturer",
        },
      ],
    },
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">{content[language].title}</h2>

          <div className="max-w-4xl mx-auto mb-12">
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
              <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{content[language].bio}</p>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {content[language].highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-card/80 backdrop-blur-sm border-secondary/20">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <highlight.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
                  <p className="text-muted-foreground text-pretty">{highlight.description}</p>
                </Card> */}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
