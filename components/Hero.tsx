import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { profile } from "@/lib/profile"

const highlights = [
  { label: "Role", value: "Associate ML Engineer" },
  { label: "Company", value: "Code Graphers" },
  { label: "Based in", value: "Lahore, Pakistan" },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--brand)_25%,transparent)] bg-[var(--brand-soft)] px-3 py-1 text-xs text-[var(--brand-badge)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)] shadow-[0_0_12px_rgba(125,205,192,0.9)]" />
            Available for AI engineering work
          </p>

          <h1 className="font-sora text-4xl font-semibold tracking-tight text-ink md:text-6xl md:leading-[1.02]">
            {profile.name}
          </h1>

          <p className="mt-4 font-sora text-lg text-brand">{profile.title}</p>
          <p className="mt-4 max-w-xl text-lg leading-8 text-mute">{profile.summary}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-fill)] px-5 py-3 text-sm font-medium text-[#0b0d10] transition-colors hover:bg-[var(--brand-fill-hover)]"
            >
              View selected work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-wash"
            >
              Download resume
              <Download className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line p-2.5 text-mute transition-colors hover:border-[var(--line-strong)] hover:text-ink"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line p-2.5 text-mute transition-colors hover:border-[var(--line-strong)] hover:text-ink"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-line p-2.5 text-mute transition-colors hover:border-[var(--line-strong)] hover:text-ink"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-10 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.label} className="rounded-2xl border border-line bg-chip px-4 py-3">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-faint">{item.label}</dt>
                <dd className="mt-1 text-sm text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="justify-self-center lg:justify-self-end">
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-[var(--brand-soft)] blur-3xl" />
            <div className="absolute -inset-3 rounded-[30px] border border-line" />
            <div className="relative overflow-hidden rounded-3xl border border-line bg-[var(--photo)] shadow-[var(--photo-shadow)]">
              <img
                src="/pic.jpg"
                alt={profile.name}
                className="h-[360px] w-[290px] object-cover object-[center_18%] md:h-[430px] md:w-[340px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
