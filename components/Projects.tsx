"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Github } from "lucide-react"
import Reveal from "@/components/Reveal"
import SectionHeading from "@/components/SectionHeading"

const projects = [
  {
    title: "Knowledge Hub",
    category: "RAG platform",
    group: "production",
    description:
      "Multi-modal RAG platform that converts documents, web pages, audio, and videos into searchable AI knowledge bases. Includes async extraction, transcription, chunking, and embeddings, plus hybrid search, reranking, citations, multi-LLM support, usage tracking, and credit-based billing.",
    tech: ["RAG", "LLMs", "Async pipelines", "Embeddings", "Search"],
    images: ["/knowledge-hub.jpg"],
  },
  {
    title: "Decisio",
    category: "AI decision support",
    group: "production",
    description:
      "Multi-tenant AI decision-support platform that turns plant-floor incidents into structured diagnoses and Decision Briefs. Built with LangGraph workflows, FastAPI, Qdrant RAG memory, deterministic safety controls, a React operations console, and PostgreSQL.",
    tech: ["LangGraph", "FastAPI", "Qdrant", "React", "PostgreSQL"],
    images: ["/decisio.jpg"],
  },
  {
    title: "Shams Vision",
    category: "Retail intelligence",
    group: "production",
    description:
      "FMCG shelf monitoring and competitor tracking platform. An asynchronous image pipeline uses Gemini Vision to extract product names, brands, prices, and packaging, with Celery workflows, catalog matching, Redis caching, and inference monitoring.",
    tech: ["Gemini Vision", "Celery", "Redis", "Computer Vision"],
    images: ["/shams-vision.jpg"],
  },
  {
    title: "SensaVision",
    category: "Traffic and safety",
    group: "production",
    description:
      "End-to-end traffic and safety monitoring platform. Live camera feeds run through YOLO on site; collision events upload clips and JSON to Google Cloud for operator review, with optional emergency alerts and vision-model summaries covering collision type, severity, and vehicles.",
    tech: ["YOLO", "Google Cloud", "Computer Vision", "Dashboards"],
    images: ["/sensavision.jpg"],
  },
  {
    title: "Human Detection on Raspberry Pi",
    category: "Edge AI",
    group: "earlier",
    description:
      "Real-time human detection system using a custom-trained YOLOv8s model. Collected and annotated about 2,000 images in Roboflow, trained and evaluated the model, then deployed it on a Raspberry Pi with a connected camera.",
    tech: ["YOLOv8s", "Roboflow", "Raspberry Pi", "Edge AI"],
    github: "https://github.com/M-Hassan-Maqsood/Object-Detection",
    images: ["/humdet.png", "/hu3.jpeg", "/hu4.jpeg"],
  },
  {
    title: "VISRA AI",
    category: "AI e-commerce",
    group: "earlier",
    description:
      "AI e-commerce assistant with visual search, personalized recommendations, and a conversational chatbot. Built with computer vision, sentence transformers, and an LLM-backed shopping flow.",
    tech: ["Computer Vision", "NLP", "Recommenders", "Flask", "React"],
    github: "https://github.com/M-Hassan-Maqsood/Elegance-Store",
    images: ["/g7.jpg", "/g1.jpg", "/g3.jpg"],
  },
  {
    title: "Face Recognition Attendance System",
    category: "Computer vision",
    group: "earlier",
    description:
      "Attendance system using MTCNN for detection and FaceNet for identity matching, with Firebase for student records and reports.",
    tech: ["FaceNet", "MTCNN", "FastAPI", "Firebase"],
    github: "https://github.com/M-Hassan-Maqsood",
    images: ["/fa1.jpg", "/fa2.jpg", "/fa5.jpg"],
  },
  {
    title: "Skin Disease Detector",
    category: "Healthcare AI",
    group: "earlier",
    description:
      "Image classification app for skin conditions with a simple upload flow and downloadable diagnostic reports.",
    tech: ["CNN", "Computer Vision", "Healthcare", "Python"],
    github: "https://github.com/M-Hassan-Maqsood/Skin-disease-detector",
    images: ["/skin1.jpg", "/skin2.jpg", "/skin3.jpg"],
  },
  {
    title: "Research Email Generator",
    category: "Automation",
    group: "earlier",
    description:
      "Desktop tool that parses a resume and contact list, then drafts personalized academic outreach emails with Gemini.",
    tech: ["NLP", "Gemini", "Python", "Automation"],
    github: "https://github.com/M-Hassan-Maqsood/Researcher-Email-Generator",
    images: ["/1.jpg", "/2.jpg", "/4.jpg"],
  },
]

const filters = [
  { id: "all", label: "All work" },
  { id: "production", label: "Production" },
  { id: "earlier", label: "Earlier projects" },
] as const

function ProjectGallery({
  images,
  alt,
  featured = false,
}: {
  images: string[]
  alt: string
  featured?: boolean
}) {
  const [index, setIndex] = useState(0)
  const total = images.length
  const hasMultiple = total > 1

  const showImage = (nextIndex: number) => {
    setIndex((nextIndex + total) % total)
  }

  return (
    <div
      className={`relative overflow-hidden bg-[var(--photo)] ${featured ? "min-h-[260px] md:h-full md:min-h-[340px]" : "aspect-[16/9]"}`}
    >
      <div className="absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-1.5 border-b border-line bg-[var(--chrome)] px-3">
        <span className="h-2 w-2 rounded-full bg-[color-mix(in_srgb,var(--faint)_50%,transparent)]" />
        <span className="h-2 w-2 rounded-full bg-[color-mix(in_srgb,var(--faint)_50%,transparent)]" />
        <span className="h-2 w-2 rounded-full bg-[color-mix(in_srgb,var(--faint)_50%,transparent)]" />
        {hasMultiple ? (
          <span className="ml-auto text-[11px] tabular-nums text-faint">
            {index + 1} / {total}
          </span>
        ) : null}
      </div>
      <div className="absolute inset-x-0 bottom-0 top-8">
        <Image
          src={images[index]}
          alt={`${alt} screenshot ${index + 1} of ${total}`}
          fill
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                showImage(index - 1)
              }}
              className="absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] text-ink shadow-sm transition-colors hover:bg-surface"
              aria-label={`Previous ${alt} screenshot`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                showImage(index + 1)
              }}
              className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] text-ink shadow-sm transition-colors hover:bg-surface"
              aria-label={`Next ${alt} screenshot`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--surface)_82%,transparent)] px-2 py-1.5">
              {images.map((image, imageIndex) => (
                <button
                  key={image}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    showImage(imageIndex)
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    imageIndex === index ? "w-4 bg-[var(--brand)]" : "w-1.5 bg-[color-mix(in_srgb,var(--faint)_70%,transparent)]"
                  }`}
                  aria-label={`Show ${alt} screenshot ${imageIndex + 1}`}
                  aria-current={imageIndex === index ? "true" : undefined}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all")

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.group === filter)),
    [filter],
  )

  const featured = filter === "all" ? visible[0] : null
  const rest = featured ? visible.slice(1) : visible

  return (
    <section id="projects" className="section-shell">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="Projects"
              title="Selected work"
              description="Production AI systems from recent work, plus earlier applied machine learning and computer vision projects."
            />
          </div>
          <Reveal delay={80} className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  filter === item.id
                    ? "bg-[var(--brand-fill)] text-[#0b0d10]"
                    : "border border-line text-mute hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </Reveal>
        </div>

        {featured ? (
          <Reveal key={`${filter}-${featured.title}`} variant="card">
          <article className="project-card group mb-6 overflow-hidden md:grid md:grid-cols-[1.15fr_0.85fr]">
            {featured.images.length ? <ProjectGallery images={featured.images} alt={featured.title} featured /> : null}
            <div className="flex flex-col justify-center p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-brand">{featured.category}</p>
              <h3 className="mt-2 font-sora text-2xl font-semibold text-ink">{featured.title}</h3>
              <p className="mt-4 text-sm leading-7 text-mute">{featured.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featured.tech.map((item) => (
                  <span key={item} className="rounded-full border border-line px-2.5 py-1 text-xs text-mute">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
          </Reveal>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((project, index) => (
            <Reveal key={`${filter}-${project.title}`} variant="card" delay={index * 80}>
            <article className="project-card group h-full overflow-hidden">
              {project.images.length ? <ProjectGallery images={project.images} alt={project.title} /> : null}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-brand">{project.category}</p>
                    <h3 className="mt-2 font-sora text-lg font-semibold text-ink">{project.title}</h3>
                  </div>
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md p-1.5 text-mute transition-colors hover:bg-wash hover:text-ink"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-7 text-mute">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span key={item} className="rounded-full border border-line px-2.5 py-1 text-xs text-mute">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
