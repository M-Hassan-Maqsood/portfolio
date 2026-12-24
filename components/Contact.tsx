"use client"

import type React from "react"
import { useState } from "react"
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import Reveal from "@/components/Reveal"
import SectionHeading from "@/components/SectionHeading"
import { profile } from "@/lib/profile"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`)
    const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.name} <${formData.email}>`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="section-shell section-alt">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s talk"
          description="Open to AI engineering roles, production ML work, and technical collaboration."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <Reveal variant="card" delay={40}>
            <a
              href={`mailto:${profile.email}`}
              className="surface-card flex items-start gap-3 p-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-brand">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-faint">Email</p>
                <p className="mt-1 text-sm text-ink">{profile.email}</p>
              </div>
            </a>
            </Reveal>
            <Reveal variant="card" delay={110}>
            <a
              href={profile.phoneHref}
              className="surface-card flex items-start gap-3 p-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-brand">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-faint">Phone</p>
                <p className="mt-1 text-sm text-ink">{profile.phone}</p>
              </div>
            </a>
            </Reveal>
            <Reveal variant="card" delay={180}>
            <div className="surface-card flex items-start gap-3 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-brand">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-faint">Location</p>
                <p className="mt-1 text-sm text-ink">{profile.location}</p>
              </div>
            </div>
            </Reveal>
            <Reveal delay={240}>
            <div className="flex gap-3 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line p-2.5 text-mute hover:text-ink"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line p-2.5 text-mute hover:text-ink"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            </Reveal>
          </div>

          <Reveal variant="card" delay={120}>
          <form onSubmit={handleSubmit} className="surface-card p-6 md:p-8">
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-mute">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-line bg-[var(--input)] px-4 py-3 text-sm text-ink outline-none ring-brand placeholder:text-faint focus:ring-1"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-mute">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-line bg-[var(--input)] px-4 py-3 text-sm text-ink outline-none ring-brand placeholder:text-faint focus:ring-1"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm text-mute">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full resize-none rounded-xl border border-line bg-[var(--input)] px-4 py-3 text-sm text-ink outline-none ring-brand placeholder:text-faint focus:ring-1"
                  placeholder="How can I help?"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[var(--brand-fill)] px-5 py-3 text-sm font-medium text-[#0b0d10] transition-colors hover:bg-[var(--brand-fill-hover)]"
              >
                Send message
              </button>
            </div>
          </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
