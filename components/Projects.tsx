"use client"

import { useState } from "react"
import { ExternalLink, Github, Eye, ArrowRight, Brain, Shield, Users, Monitor, Zap, MessageSquare, BarChart3, Database, Camera, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({})

  const nextImage = (projectIndex: number, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectIndex]: ((prev[projectIndex] || 0) + 1) % totalImages
    }))
  }

  const prevImage = (projectIndex: number, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectIndex]: ((prev[projectIndex] || 0) - 1 + totalImages) % totalImages
    }))
  }

  const projects = [
    {
      title: "VISRA AI",
      summary: "AI-powered e-commerce platform with visual search and intelligent recommendations",
      description:
        "Built comprehensive recommendation system with product recommendations, visual search, and chatbot integration for personalized shopping experiences.",
      tech: ["AI", "Computer Vision", "NLP", "Recommendation Systems", "Chatbot"],
      category: "AI & Machine Learning",
      gradient: "from-purple-500 to-pink-500",
      github: "https://github.com/M-Hassan-Maqsood/Elegance-Store",
      icon: Brain,
      images: ["/g7.jpg", "/g1.jpg", "/g3.jpg"],
    },
    {
      title: "Skin Disease Detector",
      summary: "Medical AI diagnostic tool with PDF report generation",
      description:
        "Developed web application for skin disease classification from images with comprehensive PDF diagnostic reports and user-friendly interface.",
      tech: ["Computer Vision", "Classification", "Healthcare", "Web App", "PDF Generation"],
      category: "AI & Machine Learning",
      gradient: "from-green-500 to-teal-500",
      github: "https://github.com/M-Hassan-Maqsood/Skin-disease-detector",
      icon: Shield,
      images: ["/skin1.jpg", "/skin2.jpg", "/skin3.jpg"],
    },
    {
      title: "Face Recognition Attendance System",
      summary: "Automated attendance system using face recognition and cloud integration",
      description:
        "Developed a face recognition-based attendance system using MTCNN for real-time detection and FaceNet for identity verification. Integrated with Firebase Realtime Database to manage student records, track attendance, and enable real-time monitoring and report generation.",
      tech: ["Face Recognition", "Fastapi", "Firebase", "Real-time Systems", "Automation"],
      category: "AI & Machine Learning",
      gradient: "from-red-500 to-orange-500",
      github: "https://github.com/M-Hassan-Maqsood",
      icon: Users,
      images: ["/fa1.jpg", "/fa2.jpg", "/fa5.jpg"],
    },
    {
      title: "Human Detection on Raspberry Pi",
      summary: "Real-time object detection system optimized for edge devices",
      description:
        "Deployed custom-trained YOLOv8 model on Raspberry Pi for efficient real-time human detection with optimized inference.",
      tech: ["YOLOv8", "Object Detection", "Raspberry Pi", "Edge Computing", "Real-time"],
      category: "AI & Machine Learning",
      gradient: "from-blue-500 to-cyan-500",
      github: "https://github.com/M-Hassan-Maqsood/Object-Detection",
      icon: Camera,
      images: ["/humdet.png", "/hu3.jpeg", "/hu4.jpeg"],
    },
    {
      title: "Research Email Automation",
      summary: "Desktop application for automated academic outreach",
      description:
        "Built desktop-based email generator with resume parsing capabilities to streamline academic outreach through personalized bulk emails.",
      tech: ["Automation", "NLP", "Desktop App", "Email Processing", "Resume Parsing"],
      category: "AI-Based Automation",
      gradient: "from-orange-500 to-red-500",
      github: "https://github.com/M-Hassan-Maqsood",
      icon: Zap,
      images: ["/1.jpg", "/2.jpg", "/4.jpg"],
    },
    {
      title: "PowerPoint Slide Generator",
      summary: "AI-powered Office add-in for automated presentation creation",
      description:
        "Developed PowerPoint add-in that automates presentation creation based on user-defined topics, slide count, and styling preferences.",
      tech: ["Automation", "Office Add-in", "Content Generation", "AI", "Presentation"],
      category: "AI-Based Automation",
      gradient: "from-indigo-500 to-purple-500",
      github: "https://github.com/M-Hassan-Maqsood/PPT-Generator",
      icon: Monitor,
      images: ["/ss1.jpg", "/ss2.jpg", "/ss4.jpg"],
    },
    {
      title: "Campus Bot",
      summary: "Intelligent chatbot for university student queries",
      description:
        "Developed Rasa-powered chatbot that transforms university web data into structured Q&A system for answering student queries.",
      tech: ["Chatbot", "Rasa", "NLP", "Web Scraping", "Q&A System"],
      category: "AI-Based Automation",
      gradient: "from-cyan-500 to-blue-500",
      github: "https://github.com/M-Hassan-Maqsood",
      icon: MessageSquare,
      images: ["/r1.jpeg", "/r3.jpeg", "/r2.jpeg"],
    },
    {
      title: "Pakistan Education Dashboard",
      summary: "Interactive analytics dashboard for educational policy insights",
      description:
        "Designed comprehensive dashboard showing educational trends in enrollment, infrastructure, and performance for policy-making insights.",
      tech: ["Data Visualization", "Dashboard", "Analytics", "Policy", "Education"],
      category: "Data Dashboards & Analytics",
      gradient: "from-yellow-500 to-orange-500",
      github: "https://github.com/M-Hassan-Maqsood/Pakistan-Educational-Dashboard",
      icon: BarChart3,
      images: ["/s3.jpg", "/s6.jpg", "/s15.jpg"],
    },
    {
      title: "Pakistan Statistics Dashboard",
      summary: "Comprehensive economic data visualization spanning 55 years",
      description:
        "Created interactive dashboard summarizing 55 years of Pakistan's economic, demographic, and political data with trend analysis.",
      tech: ["Data Analytics", "Economic Analysis", "Visualization", "Historical Data", "Trends"],
      category: "Data Dashboards & Analytics",
      gradient: "from-emerald-500 to-teal-500",
      github: "https://github.com/M-Hassan-Maqsood/Pakistan-Statistics-Dashboard-Streamlit",
      icon: Database,
      images: ["new1.jpg", "/new3.jpg", "/19.jpg"],
    },
  ]

  return (
    <section id="projects" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Innovative AI solutions that transform complex challenges into intelligent, automated systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-sm rounded-3xl p-6 border border-slate-600/50 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/10"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}
              />

              <div className="relative z-10">
                {/* Image Carousel */}
                <div className="relative mb-6 h-64 md:h-72 bg-slate-800/50 rounded-2xl overflow-hidden">
                  <Image
                    src={project.images[currentImageIndex[index] || 0]}
                    alt={`${project.title} - Image ${(currentImageIndex[index] || 0) + 1}`}
                    fill
                    className="object-contain transition-all duration-500 group-hover:scale-105"
                  />
                  
                  {/* Image Navigation */}
                  {project.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          prevImage(index, project.images.length)
                        }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={16} className="text-white" />
                      </button>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          nextImage(index, project.images.length)
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
                        aria-label="Next image"
                      >
                        <ChevronRight size={16} className="text-white" />
                      </button>
                      
                      {/* Image Indicators */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                        {project.images.map((_, imgIndex) => (
                          <button
                            key={imgIndex}
                            onClick={(e) => {
                              e.stopPropagation()
                              setCurrentImageIndex(prev => ({
                                ...prev,
                                [index]: imgIndex
                              }))
                            }}
                            className={`w-2 h-2 rounded-full transition-all duration-200 ${
                              (currentImageIndex[index] || 0) === imgIndex
                                ? 'bg-cyan-400'
                                : 'bg-white/50 hover:bg-white/70'
                            }`}
                            aria-label={`Go to image ${imgIndex + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${project.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <project.icon className="w-7 h-7 text-white" />
                  </div>

                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-slate-600/50 hover:bg-cyan-500 rounded-xl transition-all duration-200 hover:scale-110"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github size={18} className="text-white" />
                    </a>
                    <button 
                      className="p-2 bg-slate-600/50 hover:bg-cyan-500 rounded-xl transition-all duration-200 hover:scale-110"
                      aria-label={`View ${project.title} project details`}
                    >
                      <ExternalLink size={18} className="text-white" />
                    </button>
                  </div>
                </div>

                {/* Category Badge */}
                <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium border border-cyan-400/30 mb-4">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300 line-clamp-2">
                  {project.title}
                </h3>

                {/* Summary */}
                <p className="text-slate-400 text-sm mb-4 leading-relaxed line-clamp-2">{project.summary}</p>

                {/* Description - Shows on hover */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${hoveredProject === index ? "max-h-20 mb-4" : "max-h-0"}`}
                >
                  <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-600/30 text-slate-300 rounded-full text-xs font-medium border border-slate-500/50 group-hover:border-cyan-400/30 group-hover:text-cyan-300 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-3 py-1 bg-slate-600/30 text-slate-400 rounded-full text-xs font-medium border border-slate-500/50">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

                {/* Learn More */}
                <div className="flex items-center text-cyan-400 font-medium text-sm group-hover:text-cyan-300 transition-colors duration-200">
                  <span>Learn More</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-16">
          <a
            href="https://github.com/M-Hassan-Maqsood"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25"
          >
            <Github size={20} />
            View All Projects on GitHub
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
