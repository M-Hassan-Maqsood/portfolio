import { BarChart3, Brain, Code2, Server, Wrench } from "lucide-react"
import Reveal from "@/components/Reveal"
import SectionHeading from "@/components/SectionHeading"

const groups = [
  {
    title: "Programming",
    icon: Code2,
    span: "md:col-span-2",
    skills: ["Python", "SQL"],
  },
  {
    title: "ML / AI",
    icon: Brain,
    span: "md:col-span-4",
    skills: [
      "LangChain",
      "LangGraph",
      "Transformers",
      "CNNs",
      "RAG",
      "YOLO",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Computer Vision",
      "NLP",
      "Deep Learning",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    span: "md:col-span-3",
    skills: ["Django", "FastAPI", "Celery", "Redis", "WebSockets", "REST APIs"],
  },
  {
    title: "Tools and platforms",
    icon: Wrench,
    span: "md:col-span-3",
    skills: ["Git", "Docker", "AWS", "GCP", "Linux", "Jupyter", "Azure", "Streamlit"],
  },
  {
    title: "Data",
    icon: BarChart3,
    span: "md:col-span-6",
    skills: ["Pandas", "Matplotlib", "Seaborn", "Data analysis"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-shell section-alt">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Technical stack"
          description="Languages, AI tooling, backend services, cloud platforms, and data tools used across production and applied work."
        />

        <div className="grid gap-5 md:grid-cols-6">
          {groups.map((group, index) => {
            const Icon = group.icon
            return (
              <Reveal key={group.title} variant="card" delay={index * 80} className={group.span}>
                <div className="surface-card h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-brand">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-medium text-ink">{group.title}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-chip px-3 py-1 text-xs text-mute">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
