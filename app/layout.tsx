import type React from "react"
import type { Metadata } from "next"
import { Inter, Sora, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Muhammad Hassan Maqsood - AI Engineer",
  description:
    "Senior AI & Machine Learning Engineer crafting intelligent systems that solve real-world problems through cutting-edge technology and innovation.",
  keywords:
    "AI Engineer, Machine Learning, Computer Vision, NLP, Deep Learning, Python, TensorFlow, YOLOv8, Senior Developer",
  authors: [{ name: "Muhammad Hassan Maqsood" }],
  openGraph: {
    title: "Muhammad Hassan Maqsood - AI Engineer",
    description: "Building intelligent systems for a smarter world through cutting-edge AI and Machine Learning",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${sora.variable} ${jetbrainsMono.variable}`}>
      <body className="font-inter antialiased">{children}</body>
    </html>
  )
}
