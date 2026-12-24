import type React from "react"
import type { Metadata } from "next"
import { Inter, Sora } from "next/font/google"
import Navbar from "@/components/Navbar"
import { ThemeProvider } from "@/components/theme-provider"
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

export const metadata: Metadata = {
  title: "Muhammad Hassan Maqsood — Associate ML Engineer",
  description:
    "Associate AI Engineer in Lahore building production AI systems across LLMs, RAG, computer vision, NLP, and backend services with Python, Django, and FastAPI.",
  keywords:
    "Associate ML Engineer, Associate AI Engineer, LLMs, RAG, LangChain, LangGraph, Python, Django, FastAPI, Computer Vision, NLP",
  authors: [{ name: "Muhammad Hassan Maqsood" }],
  openGraph: {
    title: "Muhammad Hassan Maqsood — Associate ML Engineer",
    description:
      "Associate AI Engineer building production AI systems across LLMs, RAG, computer vision, NLP, and backend services.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark scroll-smooth ${inter.variable} ${sora.variable}`}>
      <body className="bg-page font-inter text-ink antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("motion-ready")`,
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="portfolio-theme">
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
