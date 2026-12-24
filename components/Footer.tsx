import Reveal from "@/components/Reveal"
import { profile } from "@/lib/profile"

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-sora text-lg font-semibold text-ink">{profile.name}</p>
          <p className="mt-2 text-sm text-faint">
            {profile.title} · {profile.location}
          </p>
          <p className="mt-4 text-sm text-faint">© {new Date().getFullYear()} {profile.name}</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-faint">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-ink">
            Email
          </a>
          <a href={profile.resume} download className="hover:text-ink">
            Resume
          </a>
        </div>
      </Reveal>
    </footer>
  )
}
