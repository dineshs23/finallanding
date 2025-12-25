import { motion } from 'framer-motion'

const Features = () => {
  return (
    <section className="relative py-32 px-4 bg-gradient-to-r from-blue-500 to-gray-700 text-white overflow-hidden min-h-screen flex items-center">
      
      {/* Animated ambient background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-white/20 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-300/20 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/10 rounded-full blur-[180px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto relative w-full">
        {/* Header with animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg"
          >
            Your Agent,<br />Always Working
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed mb-2"
          >
            While you sleep, your AI agent is scanning opportunities,
            tailoring applications, and preparing for interviews.
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base text-white/80 max-w-2xl mx-auto"
          >
            It learns your preferences, adapts to market trends,
            and optimizes every interaction.
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg text-white font-bold mt-6 drop-shadow"
          >
            This isn't automation. This is augmentation.
          </motion.p>
        </motion.div>

        {/* Tree Structure */}
        <div className="relative flex flex-col items-center gap-12 py-12">
          
          {/* Level 1 - Top Node */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
            className="relative z-20"
          >
            <motion.div
              whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative group"
            >
              <motion.div 
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-white/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" 
              />
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/30 rounded-3xl p-8 min-w-[340px] shadow-2xl hover:border-white/50 hover:bg-white/15 transition-all duration-500">
                <div className="flex items-start gap-4">
                  <motion.div 
                    animate={{
                      rotate: [0, 360]
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg"
                  >
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 drop-shadow">Scan & Analyze</h3>
                    <p className="text-white/90 text-sm">1000+ jobs/day across platforms</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Connection Line 1 with particles */}
          <div className="relative w-0.5 h-16">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full h-full bg-gradient-to-b from-white/60 to-white/30 origin-top"
            />
            <motion.div
              animate={{
                y: [0, 64, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-lg"
            />
          </div>

          {/* Central Hub with intense animations */}
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -180 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6, type: "spring", bounce: 0.5 }}
            className="relative z-20"
          >
            <div className="relative">
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.1, 0.4],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-full bg-white/40 blur-3xl"
              />
              <motion.div
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="relative w-36 h-36 rounded-full bg-gradient-to-br from-white via-blue-300 to-gray-400 flex items-center justify-center shadow-2xl"
              >
                <motion.div 
                  animate={{
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-xl border-2 border-white/40 flex items-center justify-center"
                >
                  <span className="text-white font-bold text-xl drop-shadow-lg">AI Core</span>
                </motion.div>
              </motion.div>
              {/* Orbiting particles */}
              {[0, 120, 240].map((angle, i) => (
                <motion.div
                  key={i}
                  animate={{
                    rotate: [angle, angle + 360]
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute top-1/2 left-1/2 w-full h-full"
                  style={{ transformOrigin: 'center' }}
                >
                  <div className="absolute -top-2 left-1/2 w-4 h-4 bg-white rounded-full shadow-lg" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Connection Lines Branching with animated paths */}
          <div className="relative w-full max-w-3xl h-24 flex justify-center">
            <motion.svg
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.8 }}
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 600 100"
            >
              {/* Left branch */}
              <motion.path
                d="M 300 0 Q 200 50 100 100"
                stroke="white"
                strokeWidth="3"
                fill="none"
                strokeDasharray="8,8"
                strokeOpacity="0.6"
                animate={{
                  strokeDashoffset: [0, -16]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              {/* Right branch */}
              <motion.path
                d="M 300 0 Q 400 50 500 100"
                stroke="white"
                strokeWidth="3"
                fill="none"
                strokeDasharray="8,8"
                strokeOpacity="0.6"
                animate={{
                  strokeDashoffset: [0, -16]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </motion.svg>
          </div>

          {/* Level 2 - Two Nodes with staggered animations */}
          <div className="flex gap-32 items-start relative z-20">
            {/* Left Node */}
            <motion.div
              initial={{ opacity: 0, x: -80, rotate: -10 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1, type: "spring", bounce: 0.4 }}
            >
              <motion.div
                whileHover={{ scale: 1.08, y: -8, rotateY: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative group"
              >
                <motion.div 
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                  className="absolute inset-0 bg-white/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" 
                />
                <div className="relative bg-white/10 backdrop-blur-xl border border-white/30 rounded-3xl p-8 min-w-[340px] shadow-2xl hover:border-white/50 hover:bg-white/15 transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      animate={{
                        y: [0, -5, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 drop-shadow">Optimize & Apply</h3>
                      <p className="text-white/90 text-sm">Tailored resumes for each role</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Node */}
            <motion.div
              initial={{ opacity: 0, x: 80, rotate: 10 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1, type: "spring", bounce: 0.4 }}
            >
              <motion.div
                whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative group"
              >
                <motion.div 
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute inset-0 bg-white/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" 
                />
                <div className="relative bg-white/10 backdrop-blur-xl border border-white/30 rounded-3xl p-8 min-w-[340px] shadow-2xl hover:border-white/50 hover:bg-white/15 transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      animate={{
                        y: [0, -5, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                      className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 drop-shadow">Learn & Adapt</h3>
                      <p className="text-white/90 text-sm">Continuous improvement from feedback</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Connection Line to Bottom with particles */}
          <div className="relative w-0.5 h-16">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="w-full h-full bg-gradient-to-b from-white/60 to-white/30 origin-top"
            />
            <motion.div
              animate={{
                y: [0, 64, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-lg"
            />
          </div>

          {/* Level 3 - Bottom Node */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.4, type: "spring", bounce: 0.4 }}
            className="relative z-20"
          >
            <motion.div
              whileHover={{ scale: 1.08, y: -8, rotateY: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative group"
            >
              <motion.div 
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5
                }}
                className="absolute inset-0 bg-white/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" 
              />
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/30 rounded-3xl p-8 min-w-[340px] shadow-2xl hover:border-white/50 hover:bg-white/15 transition-all duration-500">
                <div className="flex items-start gap-4">
                  <motion.div 
                    animate={{
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center flex-shrink-0 shadow-lg"
                  >
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 drop-shadow">Interview Prep</h3>
                    <p className="text-white/90 text-sm">AI-powered practice sessions</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Features List with animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-20 text-center"
        >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="inline-block bg-white/10 backdrop-blur-xl border border-white/30 rounded-3xl p-8 shadow-2xl"
          >
            <ul className="space-y-4 text-left">
              {[
                "Autonomous application submission across 100+ platforms",
                "Adaptive learning from every interaction and feedback",
                "Real-time interview preparation and practice sessions"
              ].map((text, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.8 + i * 0.1, duration: 0.5 }}
                  className="text-white/95 flex items-center gap-3"
                >
                  <motion.span 
                    animate={{
                      scale: [1, 1.3, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3
                    }}
                    className="w-2 h-2 rounded-full bg-white shadow-lg"
                  />
                  {text}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom CTA with animations */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2, duration: 0.8, type: "spring" }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            animate={{
              y: [0, -5, 0]
            }}
            transition={{
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Features