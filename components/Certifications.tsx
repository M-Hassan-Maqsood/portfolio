import { ExternalLink } from "lucide-react"
import Reveal from "@/components/Reveal"
import SectionHeading from "@/components/SectionHeading"

const certifications = [
  {
    title: "Certification of Artificial Intelligence",
    issuer: "IUB",
    href: "https://drive.google.com/file/d/1mF4CBwpNNgsItJgmjx7xljIBAJhEvCKy/view?usp=sharing",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI / Coursera",
    href: "https://coursera.org/account/accomplishments/verify/T1FUCBJN0Z46",
  },
  {
    title: "Introduction to Microsoft Azure Cloud Services",
    issuer: "Microsoft",
    href: "https://coursera.org/account/accomplishments/records/43QLKYEGR2VD",
  },
  {
    title: "Python for Everybody",
    issuer: "Coursera",
    href: "https://coursera.org/verify/9HFAH9XQ23WQ",
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell section-alt">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Certifications" title="Selected credentials" />

        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <Reveal key={cert.title} variant="card" delay={index * 80}>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex h-full items-start justify-between gap-4 p-6"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-brand">{cert.issuer}</p>
                  <h3 className="mt-2 text-sm font-medium leading-6 text-ink">{cert.title}</h3>
                </div>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-faint" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
