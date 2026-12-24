import Hero from "@/components/Hero"
import About from "@/components/About"
import Experience from "@/components/Experience"
import Projects from "@/components/Projects"
import Skills from "@/components/Skills"
import Education from "@/components/Education"
import Certifications from "@/components/Certifications"
import Achievements from "@/components/Achievements"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import MotionEffects from "@/components/MotionEffects"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-page text-ink">
      <MotionEffects />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[780px] page-grid" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,_var(--glow),_transparent_58%)]" />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  )
}
