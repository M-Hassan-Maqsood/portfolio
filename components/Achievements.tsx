import { Trophy, Users, Target, Award } from "lucide-react"

export default function Achievements() {
  const achievements = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "AI Bootcamp Organizer",
      description:
        "Successfully organized comprehensive AI Bootcamp at Deep Embed Lab IUB, training students in practical AI applications",
      category: "Leadership",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Web Scraping Workshop Lead",
      description:
        "Led hands-on workshop on web scraping techniques and data extraction methodologies for research purposes",
      category: "Education",
      gradient: "from-green-500 to-teal-500",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "M(IT)^2 2025 Contest Participant",
      description:
        "Participated in prestigious M(IT)^2 2025 Winter Contest, demonstrating competitive programming skills",
      category: "Competition",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "ACM IUB Chapter Member",
      description:
        "Active member of ACM IUB Chapter 2, contributing to computer science community and professional development",
      category: "Community",
      gradient: "from-orange-500 to-red-500",
    },
  ]

  return (
    <section id="achievements" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Achievements</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Recognition for leadership, innovation, and contributions to the AI and tech community
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-sm rounded-3xl p-6 border border-slate-600/50 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/10 text-center"
            >
              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${achievement.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className="text-white">{achievement.icon}</div>
                </div>

                {/* Category Badge */}
                <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium border border-cyan-400/30 mb-4">
                  {achievement.category}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                  {achievement.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 leading-relaxed text-sm">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Recognition */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-600/50 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Professional Recognition</h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              Recognized for exceptional contributions to AI education, community building, and technical innovation.
              Committed to advancing the field of artificial intelligence through practical applications and knowledge
              sharing.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 text-cyan-300 rounded-full text-sm font-medium">
                Community Leader
              </span>
              <span className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 text-purple-300 rounded-full text-sm font-medium">
                Technical Educator
              </span>
              <span className="px-4 py-2 bg-gradient-to-r from-green-500/20 to-teal-500/20 border border-green-400/30 text-green-300 rounded-full text-sm font-medium">
                Innovation Advocate
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
