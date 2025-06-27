import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-800 border-t border-slate-700 py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center">
          <div className="mb-10">
            <h3 className="text-3xl font-bold text-white mb-5 hover:text-cyan-300 transition duration-300">
              Muhammad Hassan Maqsood
            </h3>
            <p className="text-slate-400 text-lg">AI Engineer</p>
          </div>

          <div className="flex justify-center space-x-8 mb-8">
            <Link href="https://github.com/M-Hassan-Maqsood" target="_blank" rel="noopener noreferrer">
              <span className="text-slate-400 hover:text-white transition duration-300">GitHub</span>
            </Link>
            <Link href="https://www.linkedin.com/in/hassan-maqsood-0a165b23b/" target="_blank" rel="noopener noreferrer">
              <span className="text-slate-400 hover:text-white transition duration-300">LinkedIn</span>
            </Link>
          </div>

          <div className="border-t border-slate-700 pt-10">
            <p className="text-slate-400 mb-6">
              Crafted with passion and precision, blending intelligent design with cutting-edge technology.
            </p>

            <div className="bg-gradient-to-r from-slate-700 to-slate-600 rounded-2xl p-7 mb-7 border border-slate-600 hover:shadow-lg transition duration-300">
              <blockquote className="text-xl text-cyan-300 font-medium italic">
                "The best way to predict the future is to create it." - Peter Drucker
              </blockquote>
            </div>

            <p className="text-slate-500">© 2025 Muhammad Hassan Maqsood. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
