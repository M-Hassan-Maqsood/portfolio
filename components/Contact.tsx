"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, Github, Linkedin } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 opacity-50 z-0"></div>

      {/* Animated Circles */}
      <div className="absolute top-0 left-0 w-48 h-48 rounded-full bg-cyan-500 mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-blue-500 mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Build Something Amazing</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Ready to discuss your next AI project or explore collaboration opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Get In Touch</h3>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                Whether you're looking to implement AI solutions, need consultation on ML projects, or want to discuss
                innovative ideas, I'm here to help turn your vision into reality.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center group bg-slate-800/50 backdrop-blur-md rounded-xl p-4 hover:bg-slate-700/70 transition-colors duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">Email</p>
                  <a
                    href="mailto:hassanios665@gmail.com"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-200 text-lg"
                  >
                    hassanios665@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center group bg-slate-800/50 backdrop-blur-md rounded-xl p-4 hover:bg-slate-700/70 transition-colors duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">Phone</p>
                  <a
                    href="tel:+923453432496"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-200 text-lg"
                  >
                    +92 345 3432496
                  </a>
                </div>
              </div>

              <div className="flex items-center group bg-slate-800/50 backdrop-blur-md rounded-xl p-4 hover:bg-slate-700/70 transition-colors duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">Location</p>
                  <p className="text-slate-400 text-lg">Lahore, Pakistan</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6 pt-8">
              <a
                href="https://github.com/M-Hassan-Maqsood"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-slate-700 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Github className="w-6 h-6 text-white" />
              </a>
              <a
                href="https://www.linkedin.com/in/hassan-maqsood-0a165b23b/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-slate-700 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-6 h-6 text-white" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-slate-600">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-4 bg-slate-600/50 border border-slate-500 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-4 bg-slate-600/50 border border-slate-500 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-4 bg-slate-600/50 border border-slate-500 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or how we can collaborate..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/25"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
