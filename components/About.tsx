import Reveal from "@/components/Reveal"
import SectionHeading from "@/components/SectionHeading"

const facts = [
  { label: "Focus", value: "LLMs, RAG, agents, computer vision, NLP" },
  { label: "Stack", value: "Python, Django, FastAPI, AWS, GCP" },
]

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About"
          title="Production AI systems, end to end"
          description="I design multi-tenant applications, intelligent agent workflows, and automation pipelines, then ship them as reliable services teams can run in production."
        />

        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal className="space-y-5 text-base leading-8 text-mute" delay={80}>
            <p>
              I am an Associate ML Engineer at Code Graphers. I build and deploy production AI systems across
              large language models, retrieval-augmented generation, computer vision, NLP, and backend services.
            </p>
            <p>
              My work covers the full path from data ingestion to cloud deployment on AWS and GCP. I build
              scalable REST APIs with Python, Django, and FastAPI, and I integrate models, databases, and
              third-party APIs into usable products.
            </p>
            <p>
              Before this role, I completed a Software Engineer internship at Barq Dev, where I worked on Django
              applications, REST APIs, and backend performance. Earlier, I worked as an AI intern and teaching
              assistant at Deep Embed, building computer vision systems and mentoring students in machine
              learning.
            </p>
          </Reveal>

          <dl className="grid gap-3 self-start">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} variant="card" delay={140 + index * 90}>
                <div className="surface-card px-5 py-4">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-faint">{fact.label}</dt>
                  <dd className="mt-2 text-sm text-ink">{fact.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
