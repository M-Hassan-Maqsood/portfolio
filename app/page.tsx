import Hero from "@/components/Hero"
import About from "@/components/About"
import Education from "@/components/Education"
import Projects from "@/components/Projects"
import Experience from "@/components/Experience"
import Skills from "@/components/Skills"
import Achievements from "@/components/Achievements"
import Certifications from "@/components/Certifications"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
      <Hero />
      <About />
      <Education />
      <Projects />
      <Experience />
      <Skills />
      <Achievements />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  )
}
