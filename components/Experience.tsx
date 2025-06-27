import { Calendar, MapPin } from "lucide-react"

export default function Experience() {
  const experiences = [
    {
      title: "Teaching Assistant (AI Course)",
      company: "Deep Embed",
      period: "Dec 2024 – May 2025",
      location: "Bahawalpur, Pakistan",
      type: "Part-time",
      responsibilities: [
        "Delivered and managed AI course content, labs, and evaluations",
        "Mentored students in Python, ML, DL, Computer Vision, and NLP",
        "Developed practical AI projects and assessment frameworks",
      ],
      color: "cyan",
    },
    {
      title: "Machine Learning Intern",
      company: "Deep Embed",
      period: "Aug 2023 – May 2025",
      location: "Bahawalpur, Pakistan",
      type: "Internship",
      responsibilities: [
        "Developed intelligent detection systems for real-world applications",
        "Implemented ML solutions on embedded devices for edge inference",
        "Optimized model performance for resource-constrained environments",
      ],
      color: "blue",
    },
  ]

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-900/40">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 opacity-50 blur-lg"></div>

      <div className="container mx-auto px-6 max-w-6xl relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experience Timeline</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8 rounded-full"></div>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-blue-500">
            <div className="absolute inset-y-0 left-0 ml-0.5 w-0.5 bg-white/10"></div>
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative flex items-start transition-all duration-300">
                {/* Timeline Dot */}
                <div
                  className={`absolute left-6 w-4 h-4 rounded-full z-10 transform transition-transform duration-500 group-hover:scale-125 bg-gradient-to-r from-${exp.color}-400 to-${exp.color}-500 shadow-md`}
                >
                  <div className="absolute -inset-1 rounded-full blur opacity-75 bg-gradient-to-r from-${exp.color}-400 to-${exp.color}-500"></div>
                </div>

                {/* Content */}
                <div className="ml-20 w-full group">
                  <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-slate-700 shadow-lg transition-all duration-300 hover:scale-[1.01] hover:shadow-xl">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                        <p className="text-xl text-cyan-400 font-semibold mb-2">{exp.company}</p>
                        <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-medium border border-cyan-400/30">
                          {exp.type}
                        </span>
                      </div>

                      <div className="flex flex-col lg:items-end mt-4 lg:mt-0 space-y-2">
                        <div className="flex items-center text-slate-400">
                          <Calendar size={16} className="mr-2" />
                          <span className="font-medium">{exp.period}</span>
                        </div>
                        <div className="flex items-center text-slate-400">
                          <MapPin size={16} className="mr-2" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                          <span className="text-slate-300 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
