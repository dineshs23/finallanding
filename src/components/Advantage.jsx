import React from "react"

const advantages = [
  {
    id: "ai",
    label: "CORE INTELLIGENCE",
    title: "AI-First Architecture",
    description: "Proprietary AI models trained on developer skills, behavior, and hiring outcomes — not resumes alone.",
    position: "left-top",
  },
  {
    id: "verified",
    label: "QUALITY LAYER",
    title: "Verified Talent Pool",
    description: "Every developer passes technical assessments, portfolio review, and skill validation before matching.",
    position: "right-top",
  },
  {
    id: "pacing",
    label: "BURNOUT CONTROL",
    title: "Smart Pacing System",
    description: "Patent-pending cooldown algorithm controls application velocity to maximize response rate.",
    position: "left-bottom",
    stats: ["14d → 3d", "5% → 47%"],
  },
  {
    id: "value",
    label: "NETWORK EFFECTS",
    title: "Two-Sided Value",
    description: "More developers improve matching accuracy. Better matches attract better companies.",
    position: "right-bottom",
    stats: ["50+ → 8", "4.8 / 5.0"],
  },
]

const Advantage = () => {
  return (
    <section className="relative py-32 px-6 bg-gradient-to-r from-blue-500 to-gray-700 overflow-hidden">
      {/* Animations */}
      <style>
        {`
          @keyframes subtleShake {
            0% { transform: translateX(0); }
            25% { transform: translateX(-2px); }
            50% { transform: translateX(2px); }
            75% { transform: translateX(-1px); }
            100% { transform: translateX(0); }
          }
          .adv-node:hover { 
            animation: subtleShake 0.35s ease-in-out; 
          }
        `}
      </style>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-28">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Underlying Magic of Skynetic
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Not features — a system designed to compress time, increase signal, and eliminate hiring noise.
          </p>
        </div>

        {/* System Layout */}
        <div className="relative flex items-center justify-center min-h-[600px]">
          {/* Center Core */}
          <div className="absolute z-20">
            <div className="w-64 h-64 rounded-full bg-white/15 backdrop-blur-2xl border border-white/30 flex flex-col items-center justify-center text-center shadow-2xl hover:shadow-[0_0_60px_rgba(34,211,238,0.35)] transition-shadow duration-500">
              <h3 className="text-2xl font-bold text-white mb-2">Skynetic AI</h3>
              <p className="text-blue-100 text-sm">Matching · Verification · Pacing</p>
            </div>
          </div>

          {/* Advantage Nodes */}
          {advantages.map((adv) => (
            <div
              key={adv.id}
              className={`group adv-node absolute max-w-sm ${
                adv.position === "left-top"
                  ? "left-0 top-0 text-right"
                  : adv.position === "right-top"
                  ? "right-0 top-0 text-left"
                  : adv.position === "left-bottom"
                  ? "left-0 bottom-0 text-right"
                  : "right-0 bottom-0 text-left"
              }`}
            >
              {/* Connector */}
              <div
                className={`flex items-center mb-4 ${
                  adv.position.includes("left") ? "justify-end" : "justify-start"
                }`}
              >
                <div className="w-32 h-px bg-white/20 group-hover:bg-cyan-300 transition-colors" />
                <div className="w-3 h-3 rounded-full bg-white ml-2 mr-2 group-hover:bg-cyan-300 group-hover:shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-all" />
              </div>

              {/* Content */}
              <span className="text-xs uppercase tracking-widest text-blue-200">{adv.label}</span>
              <h4 className="text-2xl font-semibold text-white mt-2 mb-3 group-hover:text-cyan-300 transition-colors">
                {adv.title}
              </h4>
              <p className="text-blue-100/90 leading-relaxed mb-4 group-hover:text-blue-50 transition-colors">
                {adv.description}
              </p>

              {/* Stats */}
              {adv.stats && (
                <div className="flex gap-6 text-white font-semibold justify-end md:justify-start">
                  {adv.stats.map((stat, i) => (
                    <span key={i} className="text-lg">
                      {stat}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantage
