import { Award, BookOpen, Trophy, Users } from "lucide-react"
import Reveal from "@/components/Reveal"
import SectionHeading from "@/components/SectionHeading"

const achievements = [
  {
    title: "AI Bootcamp Organizer",
    detail: "Organized an AI bootcamp at Deep Embed Lab, IUB, focused on practical AI applications.",
    icon: Award,
  },
  {
    title: "Web Scraping Workshop Lead",
    detail: "Led a hands-on workshop on web scraping and data extraction for research use.",
    icon: BookOpen,
  },
  {
    title: "ACM IUB Chapter Member",
    detail: "Contributed to the Islamia University of Bahawalpur ACM student chapter.",
    icon: Users,
  },
  {
    title: "M(IT)^2 2025 Contest Participant",
    detail: "Participated in the M(IT)^2 2025 Winter Contest.",
    icon: Trophy,
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="section-shell">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Community" title="Leadership and activities" />

        <div className="grid gap-4 md:grid-cols-2">
          {achievements.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} variant="card" delay={index * 80}>
                <article className="surface-card h-full p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-brand">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-sm font-medium text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-mute">{item.detail}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
