import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Code, Coffee, Lightbulb, Rocket, Download, 
  Brain, Target, Figma, Github, Terminal,
  Gamepad2, BookOpen, Mountain, 
  Tent, Waves, Cpu, Sparkles
} from 'lucide-react'

function AboutSection({ darkMode }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { icon: Code, value: '2', label: 'Projects Built', color: 'from-cyan-500 to-blue-500' },
    { icon: Brain, value: 'Problem', label: 'Solver Mindset', color: 'from-purple-500 to-pink-500' },
    { icon: Target, value: 'Creative', label: 'Solution Focus', color: 'from-emerald-500 to-green-500' },
    { icon: Rocket, value: 'Innovation', label: 'Driven Approach', color: 'from-orange-500 to-red-500' },
  ]

  const hobbies = [
    { icon: Gamepad2, name: 'Football', description: 'Team sports', color: 'bg-green-500/20' },
    { icon: Gamepad2, name: 'Gaming', description: 'Strategy games', color: 'bg-purple-500/20' },
    { icon: BookOpen, name: 'Learning', description: 'New tech', color: 'bg-blue-500/20' },
    { icon: Waves, name: 'Swimming', description: 'Water sports', color: 'bg-cyan-500/20' },
    { icon: Mountain, name: 'Hiking', description: 'Nature', color: 'bg-emerald-500/20' },
    { icon: Tent, name: 'Camping', description: 'Outdoors', color: 'bg-orange-500/20' },
  ]

  return (
    <section id="about" className="relative py-16 md:py-40 overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              background: darkMode ? '#3b82f6' : '#1d4ed8',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.1,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.cos(i) * 20, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, ${darkMode ? '#3b82f6' : '#1d4ed8'} 1px, transparent 1px),
                           linear-gradient(-45deg, ${darkMode ? '#8b5cf6' : '#7c3aed'} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <Terminal className={`w-6 h-6 md:w-8 md:h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            <span className={`font-mono text-xs md:text-sm tracking-wider ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              0x01 // PERSONAL_JOURNEY
            </span>
          </div>
          
          {/* RESPONSIVE TEXT: Smaller on mobile (text-4xl), larger on desktop (text-7xl) */}
          <h2 className={`text-4xl md:text-5xl lg:text-7xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            <span className="relative">
              <span className="relative z-10">About Me</span>
              <motion.span
                className={`absolute -bottom-2 left-0 h-3 w-full ${
                  darkMode ? 'bg-gradient-to-r from-blue-500/30 to-cyan-500/30' : 'bg-gradient-to-r from-blue-400/30 to-cyan-400/30'
                }`}
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </span>
          </h2>
          
          <p className={`text-base md:text-xl max-w-3xl mx-auto px-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Developer by day, adventurer by heart – blending technology with creativity
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Left - Creative Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Card */}
            <div className={`p-6 md:p-8 rounded-3xl backdrop-blur-sm ${
              darkMode 
                ? 'bg-slate-900/70 border border-slate-800' 
                : 'bg-white/80 border border-gray-200'
            } shadow-2xl overflow-visible`}> {/* Added overflow-visible for badges */}

              {/* Profile Image Placeholder */}
              <div className="relative mb-8">
                <div className={`aspect-square rounded-2xl overflow-hidden relative z-10 ${
                  darkMode ? 'bg-gradient-to-br from-slate-800 to-slate-900' : 'bg-gradient-to-br from-gray-100 to-gray-200'
                }`}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8">
                    <div className={`p-4 rounded-2xl mb-4 ${darkMode ? 'bg-blue-500/20' : 'bg-blue-100'}`}>
                      <Cpu className={`w-10 h-10 md:w-12 md:h-12 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                    </div>
                    <p className={`font-mono text-center text-sm md:text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Passionate Developer<br/>
                      & Tech Enthusiast
                    </p>
                  </div>
                  
                  {/* Animated Gradient Border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl p-1"
                    animate={{
                      background: [
                        `linear-gradient(45deg, ${darkMode ? '#3b82f6' : '#1d4ed8'}, ${darkMode ? '#06b6d4' : '#0891b2'})`,
                        `linear-gradient(45deg, ${darkMode ? '#8b5cf6' : '#7c3aed'}, ${darkMode ? '#ec4899' : '#db2777'})`,
                        `linear-gradient(45deg, ${darkMode ? '#3b82f6' : '#1d4ed8'}, ${darkMode ? '#06b6d4' : '#0891b2'})`,
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{
                      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      maskComposite: 'exclude',
                    }}
                  />
                </div>

                {/* RESPONSIVE FLOATING BADGES: right-0 on mobile to stay inside, -right-4 on desktop */}
                <div className={`absolute -top-4 right-0 md:-right-4 flex gap-2`}>
                  <div className={`p-2 rounded-lg ${darkMode ? 'bg-cyan-500/20' : 'bg-cyan-100'} border ${darkMode ? 'border-cyan-500/30' : 'border-cyan-200'}`}>
                    <Code className={`w-4 h-4 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                  </div>
                  <div className={`p-2 rounded-lg ${darkMode ? 'bg-purple-500/20' : 'bg-purple-100'} border ${darkMode ? 'border-purple-500/30' : 'border-purple-200'}`}>
                    <Figma className={`w-4 h-4 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                  </div>
                  <div className={`p-2 rounded-lg ${darkMode ? 'bg-green-500/20' : 'bg-green-100'} border ${darkMode ? 'border-green-500/30' : 'border-green-200'}`}>
                    <Github className={`w-4 h-4 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                  </div>
                </div>
              </div>

              {/* Hobbies Grid */}
              <div>
                <h3 className={`text-lg md:text-xl font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  <Sparkles className={`w-5 h-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
                  Beyond The Code
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-3">
                  {hobbies.map((hobby, index) => (
                    <motion.div
                      key={hobby.name}
                      whileHover={{ scale: 1.05 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                      className={`p-2 md:p-3 rounded-xl ${hobby.color} backdrop-blur-sm border ${
                        darkMode 
                          ? 'border-gray-700/50 hover:border-gray-600' 
                          : 'border-gray-200 hover:border-gray-300'
                      } transition-all duration-300`}
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-2 mb-1">
                        <hobby.icon className={`w-3 h-3 md:w-4 md:h-4 ${darkMode ? 'text-white' : 'text-gray-700'}`} />
                        <span className={`font-medium text-xs md:text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {hobby.name}
                        </span>
                      </div>
                      <p className={`text-[10px] md:text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'} hidden sm:block`}>
                        {hobby.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className={`text-2xl md:text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                From <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Ideas</span>{' '}
                to <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Reality</span>
              </h3>
              
              <div className="space-y-4">
                <p className={`text-base md:text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  I'm a passionate developer with a unique blend of technical expertise and creative problem-solving skills. 
                  My journey in tech is driven by curiosity and the desire to create meaningful digital experiences.
                </p>
                
                <div className={`p-4 rounded-xl mt-4 ${darkMode ? 'bg-blue-900/20' : 'bg-blue-50'} border ${darkMode ? 'border-blue-800/30' : 'border-blue-200'}`}>
                  <p className={`italic text-sm md:text-base ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
                    "Technology is best when it brings people together. My goal is to build solutions that not only 
                    solve problems but also create connections and inspire innovation."
                  </p>
                </div>
              </div>
            </div>

            {/* Stats with Responsive Grid */}
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`p-3 md:p-4 rounded-2xl backdrop-blur-sm border ${
                    darkMode 
                      ? 'bg-slate-800/50 border-slate-700 hover:border-blue-500/50' 
                      : 'bg-white/80 border-gray-200 hover:border-blue-400/50'
                  } transition-all duration-300`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color} bg-opacity-10`}>
                      <stat.icon className={`w-4 h-4 md:w-5 md:h-5 ${darkMode ? 'text-white' : 'text-slate-900'}`} />
                    </div>
                    <div className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {stat.value}
                    </div>
                  </div>
                  <div className={`text-xs md:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons - Stack on mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 pt-4 md:pt-6"
            >
              
              
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold border transition-all ${
                  darkMode 
                    ? 'border-blue-500/30 text-blue-400 hover:bg-blue-500/10' 
                    : 'border-blue-400/50 text-blue-600 hover:bg-blue-50'
                } text-sm md:text-base`}
              >
                <Lightbulb className="w-4 h-4 md:w-5 md:h-5" />
                Let's Collaborate
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className={`mt-12 md:mt-20 p-6 md:p-8 rounded-3xl backdrop-blur-sm ${
            darkMode 
              ? 'bg-slate-900/50 border border-slate-800' 
              : 'bg-white/50 border border-gray-200'
          }`}
        >
          <h3 className={`text-xl md:text-2xl font-bold mb-6 text-center ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            What Drives Me
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Added break-words to prevent text overflow */}
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-blue-900/20' : 'bg-blue-50'} border ${darkMode ? 'border-blue-800/30' : 'border-blue-200'}`}>
              <h4 className={`font-bold mb-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>Continuous Learning</h4>
              <p className={`text-sm break-words ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Always exploring new technologies and methodologies to stay at the cutting edge.
              </p>
            </div>
            
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-purple-900/20' : 'bg-purple-50'} border ${darkMode ? 'border-purple-800/30' : 'border-purple-200'}`}>
              <h4 className={`font-bold mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Problem Solving</h4>
              <p className={`text-sm break-words ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Finding elegant solutions to complex challenges through innovative thinking.
              </p>
            </div>
            
            <div className={`p-6 rounded-2xl ${darkMode ? 'bg-green-900/20' : 'bg-green-50'} border ${darkMode ? 'border-green-800/30' : 'border-green-200'}`}>
              <h4 className={`font-bold mb-3 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>Quality & Impact</h4>
              <p className={`text-sm break-words ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Building products that not only function flawlessly but create meaningful impact.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center mt-12 md:mt-16"
        >
          <div className="inline-flex items-center gap-3 px-4">
            <span className={`font-mono text-xs md:text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'} italic`}>
              // "The only way to do great work is to love what you do." - Steve Jobs
            </span>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements - Kept as background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 rounded-full ${i % 2 === 0 ? 'bg-blue-500/20' : 'bg-cyan-500/20'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </section>
  )
}

export default AboutSection
