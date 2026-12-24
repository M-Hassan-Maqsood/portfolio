import Reveal from "@/components/Reveal"
import SectionHeading from "@/components/SectionHeading"

const experiences = [
  {
    title: "Associate ML Engineer",
    company: "Code Graphers",
    period: "Nov 2025 – Present",
    location: "Lahore, Pakistan",
    type: "Full-time",
    current: true,
    points: [
      "Designed and developed AI applications with Django, FastAPI, LLMs, and computer vision for production use.",
      "Built multi-tenant RAG systems, AI agents, and automation workflows by integrating LLMs, backend services, databases, and third-party APIs.",
      "Developed scalable backend services and REST APIs supporting end-to-end AI product features.",
      "Deployed and maintained applications on AWS, GCP, and Hostinger.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Barq Dev",
    period: "Aug 2025 – Oct 2025",
    location: "Lahore, Pakistan",
    type: "Internship",
    current: false,
    points: [
      "Developed web application features with Python and Django, including RESTful API integration and database management.",
      "Applied Django MVT patterns to improve code structure, reusability, and backend performance.",
      "Wrote clean, documented code and participated in code reviews and team discussions.",
      "Used Git and GitHub daily as part of modern development workflows.",
    ],
  },
  {
    title: "Teaching Assistant, AI Course",
    company: "Deep Embed",
    period: "Dec 2024 – May 2025",
    location: "Bahawalpur, Pakistan",
    type: "Part-time",
    current: false,
    points: [
      "Delivered AI course content, labs, and evaluations.",
      "Mentored students in Python, machine learning, deep learning, computer vision, and NLP.",
      "Developed practical AI projects and assessment frameworks.",
    ],
  },
  {
    title: "Artificial Intelligence Intern",
    company: "Deep Embed",
    period: "Aug 2023 – Oct 2024",
    location: "Bahawalpur, Pakistan",
    type: "Internship",
    current: false,
    points: [
      "Developed detection systems for real-world computer vision use cases.",
      "Implemented ML solutions on embedded devices for edge inference.",
      "Optimized model performance for resource-constrained environments.",
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-shell section-alt">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Work history"
          description="Production AI engineering, backend development, and earlier applied machine learning work."
        />

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-line md:before:left-[15px]">
          {experiences.map((job, index) => (
            <Reveal key={`${job.company}-${job.title}`} variant="card" delay={index * 90}>
            <article className="relative pl-10 md:pl-12">
              <span className="absolute left-0 top-7 h-6 w-6 rounded-full border border-[color-mix(in_srgb,var(--brand)_40%,transparent)] bg-page md:top-8">
                <span className="absolute inset-[7px] rounded-full bg-brand" />
              </span>
              <div className="surface-card p-6 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-sora text-xl font-semibold text-ink">{job.title}</h3>
                      {job.current ? (
                        <span className="rounded-full border border-[color-mix(in_srgb,var(--brand)_25%,transparent)] bg-[var(--brand-soft)] px-2.5 py-0.5 text-[11px] text-[var(--brand-badge)]">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm text-brand">{job.company}</p>
                  </div>
                  <div className="text-sm text-faint md:text-right">
                    <p>{job.period}</p>
                    <p className="mt-1">
                      {job.location} · {job.type}
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-7 text-mute">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
