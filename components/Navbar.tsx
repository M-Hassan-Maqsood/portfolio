"use client"

import { useEffect, useState } from "react"
import { Github, Linkedin, Mail, Menu, X } from "lucide-react"
import BrandMark from "@/components/BrandMark"
import ThemeToggle from "@/components/ThemeToggle"
import { navItems, profile } from "@/lib/profile"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateNav = () => {
      setScrolled(window.scrollY > 12)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)

      const offset = 120
      let current = ""
      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1))
        if (section && section.getBoundingClientRect().top <= offset) {
          current = item.href
        }
      }
      setActive(current)
    }

    updateNav()
    window.addEventListener("scroll", updateNav, { passive: true })
    window.addEventListener("resize", updateNav)
    return () => {
      window.removeEventListener("scroll", updateNav)
      window.removeEventListener("resize", updateNav)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="nav-in fixed inset-x-0 top-0 z-50">
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <div
        className={`backdrop-blur-xl transition-colors duration-300 ${
          scrolled || open ? "border-b border-line bg-[var(--header-solid)]" : "bg-[var(--header)]"
        }`}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <BrandMark />
            <span className="font-sora text-sm font-semibold tracking-tight text-ink">{profile.shortName}</span>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-line bg-chip p-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  active === item.href ? "bg-wash text-ink" : "text-mute hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-2 text-mute transition-colors hover:bg-wash hover:text-ink"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-2 text-mute transition-colors hover:bg-wash hover:text-ink"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md p-2 text-mute transition-colors hover:bg-wash hover:text-ink"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <ThemeToggle />
            <a
              href="#contact"
              className="ml-1 rounded-full bg-[var(--brand-fill)] px-3.5 py-1.5 text-xs font-medium text-[#0b0d10] transition-colors hover:bg-[var(--brand-fill-hover)]"
            >
              Let’s talk
            </a>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="rounded-md p-2 text-mute"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-line bg-[var(--header-solid)] px-6 py-6 md:hidden">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-base ${active === item.href ? "text-ink" : "text-mute"}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-sm text-mute">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-mute">
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`} className="text-sm text-mute">
                Email
              </a>
              <a href={profile.resume} download className="text-sm text-mute">
                Resume
              </a>
            </div>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex rounded-full bg-[var(--brand-fill)] px-4 py-2 text-sm font-medium text-[#0b0d10]"
            >
              Let’s talk
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
