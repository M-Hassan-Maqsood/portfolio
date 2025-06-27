export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Profile Section */}
            <div className="text-center lg:text-left">
              {/* Profile Photo */}
              <div className="relative mb-8 flex justify-center lg:justify-start">
                <div className="relative">
                  <div className="w-56 h-56 md:w-64 md:h-64 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full p-1 shadow-xl">
                    <div className="w-full h-full bg-slate-700 rounded-full flex items-center justify-center overflow-hidden">
                      <img
                        src="/pic.jpg"
                        alt="Muhammad Hassan Maqsood"
                        className="w-full h-full object-cover object-[center_15%] rounded-full"
                      />
                    </div>
                  </div>
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-cyan-400 rounded-full animate-pulse shadow-lg"></div>
                  <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-blue-500 rounded-full animate-pulse delay-1000 shadow-lg"></div>
                </div>
              </div>

              {/* Name and Title */}
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-white">Muhammad Hassan Maqsood</h3>
                <p className="text-xl text-cyan-300 font-medium">AI Engineer</p>
              </div>
            </div>

            {/* Bio Section */}
            <div className="space-y-6">
              <div className="space-y-4 text-lg text-slate-300 leading-relaxed">
                <p>
                  Passionate AI Engineer specializing in Computer Vision, NLP, and Deep Learning with hands-on
                  experience in deploying intelligent systems on embedded devices.
                </p>
                <p>
                  Currently advancing AI education as a Teaching Assistant while developing cutting-edge ML solutions
                  that bridge the gap between research and real-world applications.
                </p>
                <p>
                  Focused on creating innovative AI solutions that solve complex problems and drive meaningful impact
                  across various industries.
                </p>
              </div>

              {/* CTA Button */}
              <div className="pt-6">
                <a
                  href="mailto:hassanios665@gmail.com"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25"
                >
                  Let's Connect
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
