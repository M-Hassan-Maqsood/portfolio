import { ExternalLink } from "lucide-react"

export default function Certifications() {
  const certifications = [
    {
      title: "Artificial Intelligence Certification",
      issuer: "IUB",
      logo: "🎓",
      color: "from-blue-500 to-cyan-500",
      link: "#",
    },
    {
      title: "Python for Everybody",
      issuer: "Coursera",
      logo: "🐍",
      color: "from-green-500 to-teal-500",
      link: "#",
    },
    {
      title: "Microsoft Azure Cloud Services",
      issuer: "Coursera",
      logo: "☁️",
      color: "from-blue-600 to-indigo-600",
      link: "#",
    },
    {
      title: "Supervised Machine Learning",
      issuer: "Coursera",
      logo: "🤖",
      color: "from-purple-500 to-pink-500",
      link: "#",
    },
  ]

  return (
    <section id="certifications" className="py-24 bg-slate-800">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Certifications</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="relative group bg-black/20 rounded-2xl p-6 border border-slate-600 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/10 text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-0"></div>
              <div
                className={`relative w-20 h-20 bg-gradient-to-r ${cert.color} rounded-2xl flex items-center justify-center mx-auto mb-4 text-4xl group-hover:scale-110 transition-transform duration-300 z-10`}
              >
                {cert.logo}
              </div>

              <h3 className="relative text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300 z-10">
                {cert.title}
              </h3>

              <p className="relative text-slate-400 mb-4 z-10">{cert.issuer}</p>

              <a
                href={cert.link}
                className="relative flex items-center gap-2 mx-auto text-cyan-400 hover:text-cyan-300 transition-colors duration-200 opacity-0 group-hover:opacity-100 z-10"
              >
                <ExternalLink size={16} />
                <span className="text-sm font-medium">View Certificate</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
