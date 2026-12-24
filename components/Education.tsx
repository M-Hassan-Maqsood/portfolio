import Reveal from "@/components/Reveal"
import SectionHeading from "@/components/SectionHeading"

const subjects = [
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Natural Language Processing",
  "Neural Networks",
  "Data Science",
]

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <Reveal variant="card" delay={80}>
        <div className="surface-card overflow-hidden">
          <div className="grid md:grid-cols-[1fr_auto]">
            <div className="p-6 md:p-8">
              <h3 className="font-sora text-xl font-semibold text-ink">BS Artificial Intelligence</h3>
              <p className="mt-1 text-sm text-brand">The Islamia University of Bahawalpur</p>
              <p className="mt-3 text-sm text-faint">Nov 2021 – May 2025</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <span key={subject} className="rounded-full border border-line px-3 py-1 text-xs text-mute">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center border-t border-line px-6 py-6 md:border-l md:border-t-0 md:px-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-faint">CGPA</p>
                <p className="mt-2 font-sora text-3xl font-semibold text-ink">3.64</p>
                <p className="mt-1 text-sm text-faint">out of 4.0</p>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}
