import { Brain, Code, Database, Cpu, Cloud, GitBranch } from "lucide-react"

export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code className="w-8 h-8" />,
      skills: ["Python", "SQL"],
      color: "from-red-500 to-pink-500",
    },
    {
      title: "Tools",
      icon: <GitBranch className="w-8 h-8" />,
      skills: ["Git", "Azure", "Jupyter", "Linux"],
      color: "from-green-500 to-teal-500",
    },
    {
      title: "ML Frameworks",
      icon: <Brain className="w-8 h-8" />,
      skills: ["TensorFlow", "Keras", "Scikit-learn", "Streamlit"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Domains",
      icon: <Cpu className="w-8 h-8" />,
      skills: ["Computer Vision", "NLP", "Transformers", "Deep Learning", "Object Detection"],
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Data & Viz",
      icon: <Database className="w-8 h-8" />,
      skills: ["Matplotlib", "Seaborn", "Data Analysis"],
      color: "from-orange-500 to-yellow-500",
    },
    {
      title: "Cloud",
      icon: <Cloud className="w-8 h-8" />,
      skills: ["Microsoft Azure", "Cloud Computing"],
      color: "from-indigo-500 to-purple-500",
    },
  ]

  return (
    <section id="skills" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 opacity-40 z-0"></div>
      <div className="absolute top-1/4 left-0 w-full h-1/2 bg-gradient-to-r from-transparent via-blue-900 to-transparent opacity-20 z-0"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Technical Expertise</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group relative bg-clip-padding backdrop-filter backdrop-blur-xl bg-opacity-10 border border-gray-700 rounded-2xl p-6 md:p-8 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-blue-500/20"
            >
              {/* Gradient border overlay */}
              <div
                className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
                style={{
                  background: "linear-gradient(45deg, rgba(99, 102, 241, 0.3), rgba(56, 189, 248, 0.3))",
                }}
              ></div>

              <div className="flex items-center mb-6 relative z-10">
                <div
                  className={`p-3 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300`}
                  style={{
                    background: "linear-gradient(to right, #6366f1, #38bdf8)",
                  }}
                >
                  <div className="text-white">{category.icon}</div>
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 relative z-10">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-700/50 border border-slate-600 rounded-lg p-3 text-slate-300 font-medium hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 hover:border-cyan-400/50 hover:text-cyan-300 transition-all duration-300"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
