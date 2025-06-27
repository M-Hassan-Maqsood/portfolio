"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, ArrowRight, Sparkles, Brain, Code, Zap, Github, Linkedin, Mail } from "lucide-react"

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [textIndex, setTextIndex] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const texts = [
    "AI Engineer",
    "ML Engineer",
    "Computer Vision Expert",
    "Deep Learning Specialist",
    "Innovation Catalyst",
  ]

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Typewriter effect
  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const current = texts[textIndex]

        if (!isDeleting) {
          setCurrentText(current.substring(0, currentText.length + 1))
          if (currentText === current) {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          setCurrentText(current.substring(0, currentText.length - 1))
          if (currentText === "") {
            setIsDeleting(false)
            setTextIndex((prev) => (prev + 1) % texts.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, textIndex, texts])

  // Loading animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500)
    return () => clearTimeout(timer)
  }, [])

  // Neural network canvas animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const nodes: Array<{ x: number; y: number; vx: number; vy: number; connections: number[] }> = []
    const nodeCount = 50

    // Initialize nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        connections: [],
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw nodes
      nodes.forEach((node, i) => {
        node.x += node.vx
        node.y += node.vy

        // Bounce off edges
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1

        // Draw node
        ctx.beginPath()
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(0, 255, 255, 0.6)"
        ctx.fill()

        // Find and draw connections
        node.connections = []
        nodes.forEach((otherNode, j) => {
          if (i !== j) {
            const distance = Math.sqrt(Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2))
            if (distance < 150) {
              node.connections.push(j)
              ctx.beginPath()
              ctx.moveTo(node.x, node.y)
              ctx.lineTo(otherNode.x, otherNode.y)
              ctx.strokeStyle = `rgba(0, 255, 255, ${0.3 * (1 - distance / 150)})`
              ctx.lineWidth = 1
              ctx.stroke()
            }
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Animated Neural Network Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-20" style={{ pointerEvents: "none" }} />

      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0">
        {/* Mouse-following gradient */}
        <div
          className="absolute w-[800px] h-[800px] bg-gradient-radial from-cyan-500/20 via-blue-500/10 to-transparent rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* Static gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

        {/* Geometric elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-cyan-400/20 rotate-45 animate-spin-slow" />
        <div className="absolute bottom-32 left-20 w-24 h-24 border border-purple-400/20 rotate-12 animate-bounce-slow" />
      </div>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-float opacity-60"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Social Links - Fixed Position */}
      <div className="fixed top-6 right-6 z-50 flex gap-3">
        <a
          href="https://github.com/M-Hassan-Maqsood"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-white/10 hover:bg-cyan-400/20 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-400/25 group backdrop-blur-sm border border-white/20 cursor-pointer"
          title="GitHub Profile"
        >
          <Github className="w-5 h-5 text-gray-300 group-hover:text-cyan-400 transition-colors duration-300" />
        </a>
        <a
          href="https://www.linkedin.com/in/hassan-maqsood-0a165b23b/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-white/10 hover:bg-cyan-400/20 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-400/25 group backdrop-blur-sm border border-white/20 cursor-pointer"
          title="LinkedIn Profile"
        >
          <Linkedin className="w-5 h-5 text-gray-300 group-hover:text-cyan-400 transition-colors duration-300" />
        </a>
        <a
          href="mailto:hassanios665@gmail.com"
          className="p-4 bg-white/10 hover:bg-cyan-400/20 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-400/25 group backdrop-blur-sm border border-white/20 cursor-pointer"
          title="Send Email"
        >
          <Mail className="w-5 h-5 text-gray-300 group-hover:text-cyan-400 transition-colors duration-300" />
        </a>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">

        {/* Floating Icons */}
        <div className="absolute top-32 left-20 opacity-30 animate-float">
          <Brain className="w-16 h-16 text-cyan-400" />
        </div>
        <div className="absolute top-40 right-32 opacity-30 animate-float delay-1000">
          <Code className="w-12 h-12 text-purple-400" />
        </div>
        <div className="absolute bottom-40 left-32 opacity-30 animate-float delay-2000">
          <Zap className="w-14 h-14 text-blue-400" />
        </div>

        <div
          className={`transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Main Heading */}
          <div className="space-y-8 mb-12 pt-16 md:pt-20 lg:pt-24">
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-sora font-bold leading-tight tracking-tight">
              <span className="block bg-gradient-to-r from-white via-gray-100 to-cyan-200 bg-clip-text text-transparent mb-6">
                Muhammad Hassan
              </span>
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Maqsood
              </span>
            </h1>

            {/* Dynamic Role */}
            <div className="h-20 flex items-center justify-center">
              <div className="relative">
                <span className="text-3xl md:text-4xl lg:text-5xl font-sora font-semibold text-cyan-300">
                  {currentText}
                </span>
                <span className="animate-pulse text-cyan-400 ml-1 text-3xl md:text-4xl lg:text-5xl">|</span>

                {/* Glowing effect behind text */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 blur-xl -z-10 scale-110" />
              </div>
            </div>

            {/* Tagline */}
            <div className="max-w-5xl mx-auto space-y-4">
              <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 leading-relaxed font-light">
                Crafting intelligent systems that transform
              </p>
              <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed">
                <span className="text-cyan-400 font-medium">complex challenges</span>
                {" into "}
                <span className="text-blue-400 font-medium">innovative solutions</span>
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl font-semibold text-lg text-white overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30 btn-glow"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <Sparkles className="w-5 h-5" />
                Explore My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>

            <a
              href="mailto:hassanios665@gmail.com"
              className="px-10 py-5 border-2 border-cyan-400/50 text-cyan-400 rounded-2xl font-semibold text-lg hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/25 backdrop-blur-sm"
            >
              Let's Connect
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="flex flex-col items-center animate-bounce-slow">
            <p className="text-gray-400 text-sm mb-4 font-medium">Discover More</p>
            <button
              onClick={() => scrollToSection("about")}
              className="p-3 rounded-full border border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 hover:scale-110"
              title="Scroll to About section"
            >
              <ChevronDown size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent" />
    </section>
  )
}
