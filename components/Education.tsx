import { GraduationCap, Calendar, Award } from "lucide-react"

export default function Education() {
  return (
    <section id="education" className="py-24 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-600/50 hover:border-cyan-400/50 transition-all duration-300 hover:scale-[1.02]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              {/* Left Side - Education Info */}
              <div className="flex items-start space-x-6 mb-6 lg:mb-0">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Bachelors in Artificial Intelligence</h3>
                  <p className="text-xl text-cyan-400 font-semibold mb-3">The Islamia University of Bahawalpur</p>

                  <div className="flex items-center text-slate-400 mb-4">
                    <Calendar size={16} className="mr-2" />
                    <span className="font-medium">Nov 2021 – May 2025</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Award size={16} className="text-yellow-400 mr-2" />
                      <span className="text-slate-300 font-medium">CGPA: </span>
                      <span className="text-cyan-400 font-bold ml-1">3.64/4.0</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Academic Highlights */}
              <div className="lg:text-right">
                <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl p-6 border border-cyan-400/30">
                  <h4 className="text-lg font-bold text-white mb-3">Academic Excellence</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Performance</span>
                      <span className="text-cyan-300 font-semibold">91%</span>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-2">
                      <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full w-[91%]"></div>
                    </div>
                    <p className="text-slate-300 text-xs mt-3">
                      Specialized in AI, Machine Learning, Computer Vision, and Deep Learning
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Subjects */}
            <div className="mt-8 pt-6 border-t border-slate-600/50">
              <h4 className="text-lg font-semibold text-white mb-4">Key Subjects & Specializations</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  "Machine Learning",
                  "Deep Learning",
                  "Computer Vision",
                  "Natural Language Processing",
                  "Neural Networks",
                  "Data Science",
                  "AI Algorithms",
                  "Pattern Recognition",
                ].map((subject, index) => (
                  <div
                    key={index}
                    className="bg-slate-600/30 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 border border-slate-500/50 hover:border-cyan-400/50 rounded-xl p-3 text-center transition-all duration-300 hover:scale-105"
                  >
                    <span className="text-slate-300 hover:text-cyan-300 font-medium text-sm">{subject}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
