"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { profile } from "@/lib/profile"

const highlights = [
  { label: "Role", value: "Associate ML Engineer" },
  { label: "Company", value: "Code Graphers" },
  { label: "Based in", value: "Lahore, Pakistan" },
]

export default function Hero() {
  const photoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const photo = photoRef.current
    if (!photo) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    const update = (event?: PointerEvent) => {
      const scroll = Math.min(window.scrollY, 480)
      const pointerX = event ? (event.clientX / window.innerWidth - 0.5) * 18 : 0
      const pointerY = event ? (event.clientY / window.innerHeight - 0.5) * 14 : 0
      photo.style.transform = `translate3d(${pointerX}px, ${pointerY + scroll * 0.08}px, 0)`
    }

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => update(event))
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => update())
    }

    window.addEventListener("pointermove", onMove)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p
            className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--brand)_25%,transparent)] bg-[var(--brand-soft)] px-3 py-1 text-xs text-[var(--brand-badge)]"
            style={{ ["--hero-delay" as string]: "40ms" }}
          >
            <span className="hero-pulse h-1.5 w-1.5 rounded-full bg-[var(--brand)] shadow-[0_0_12px_rgba(125,205,192,0.9)]" />
            Available
          </p>

          <h1 className="font-sora text-4xl font-semibold tracking-tight text-ink md:text-7xl md:leading-[0.98]">
            {profile.name.split(" ").map((word, index, words) => (
              <span key={word} className="hero-word-wrap mr-[0.28em] inline-block overflow-hidden align-bottom last:mr-0">
                <span className="hero-word inline-block" style={{ ["--hero-delay" as string]: `${120 + index * 90}ms` }}>
                  {word}
                </span>
                {index < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <p className="hero-in mt-4 font-sora text-lg text-brand" style={{ ["--hero-delay" as string]: "380ms" }}>
            {profile.title}
          </p>
          <p className="hero-in mt-4 max-w-xl text-lg leading-8 text-mute" style={{ ["--hero-delay" as string]: "460ms" }}>
            {profile.summary}
          </p>

          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={{ ["--hero-delay" as string]: "540ms" }}>
            <a
              href="#projects"
              className="hero-cta inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-fill)] px-5 py-3 text-sm font-medium text-[#0b0d10] transition-colors hover:bg-[var(--brand-fill-hover)]"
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

          <div className="hero-in mt-8 flex items-center gap-3" style={{ ["--hero-delay" as string]: "620ms" }}>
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
            {highlights.map((item, index) => (
              <div
                key={item.label}
                className="hero-in tilt-card rounded-2xl border border-line bg-chip px-4 py-3"
                style={{ ["--hero-delay" as string]: `${700 + index * 80}ms` }}
              >
                <dt className="text-[11px] uppercase tracking-[0.18em] text-faint">{item.label}</dt>
                <dd className="mt-1 text-sm text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-photo justify-self-center lg:justify-self-end">
          <div ref={photoRef} className="hero-photo-shift relative">
            <div className="absolute -inset-10 rounded-full bg-[var(--brand-soft)] blur-3xl" />
            <div className="hero-ring absolute -inset-3 rounded-[30px] border border-line" />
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

      <a
        href="#about"
        className="hero-scroll absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-[0.22em] text-faint">Scroll</span>
        <span className="hero-scroll-track">
          <span />
        </span>
      </a>
    </section>
  )
}
