import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Twitter, Terminal, Sparkles } from 'lucide-react'

function HeroSection({ darkMode }) {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className={`absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl ${
            darkMode ? 'bg-blue-500/20' : 'bg-blue-300/30'
          }`}
        />
        <motion.div
          animate={{ 
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className={`absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl ${
            darkMode ? 'bg-purple-500/20' : 'bg-purple-300/30'
          }`}
        />
        
        {/* Floating Code Elements */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            animate={{ 
              opacity: [0, 1, 0],
              y: [-20, -100, -200],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className={`absolute text-xs font-mono ${darkMode ? 'text-blue-500/30' : 'text-blue-400/40'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${50 + Math.random() * 50}%`,
            }}
          >
            {['<div>', '</>', '{...}', '( )', '[ ]', '=>', 'const', 'func', '{ }', '< />'][Math.floor(Math.random() * 10)]}
          </motion.div>
        ))}

        {/* Grid Pattern */}
        <div 
          className={`absolute inset-0 ${darkMode ? 'opacity-10' : 'opacity-5'}`}
          style={{
            backgroundImage: `linear-gradient(${darkMode ? '#3b82f6' : '#2563eb'} 1px, transparent 1px), linear-gradient(90deg, ${darkMode ? '#3b82f6' : '#2563eb'} 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Terminal Style Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 ${
              darkMode ? 'bg-slate-800/80 border border-slate-700' : 'bg-white/80 border border-gray-200'
            }`}
          >
            <Terminal className={`w-4 h-4 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
            <span className="font-mono text-sm">
              <span className={darkMode ? 'text-green-400' : 'text-green-600'}>~/portfolio</span>
              <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}> $ </span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                welcome --visitor
              </motion.span>
            </span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className={`w-2 h-4 ${darkMode ? 'bg-green-400' : 'bg-green-600'}`}
            />
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            style={{ fontFamily: 'Space Grotesk' }}
          >
            <span className={darkMode ? 'text-white' : 'text-slate-900'}>Hi, I'm </span>
            <span className="relative">
              <span className={`bg-gradient-to-r ${darkMode ? 'from-blue-400 via-purple-400 to-cyan-400' : 'from-blue-600 via-purple-600 to-cyan-600'} bg-clip-text text-transparent`}>
                Aymane Kaidi
              </span>
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-2 -right-8"
              >
                <Sparkles className={`w-8 h-8 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
              </motion.span>
            </span>
          </motion.h1>

          {/* Subtitle with Typing Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <p className={`text-xl md:text-2xl font-mono ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              <span className={darkMode ? 'text-blue-400' : 'text-blue-600'}>const</span>{' '}
              <span className={darkMode ? 'text-purple-400' : 'text-purple-600'}>role</span>{' '}
              <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>=</span>{' '}
              <span className={darkMode ? 'text-green-400' : 'text-green-600'}>"Full Stack Developer"</span>
              <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>;</span>
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className={`text-lg md:text-xl max-w-2xl mx-auto mb-12 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
            style={{ fontFamily: 'Space Grotesk' }}
          >
            I craft beautiful, performant web applications with modern technologies. 
            Passionate about clean code and exceptional user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all"
              style={{ fontFamily: 'Space Grotesk' }}
            >
              Let's Work Together
            </motion.button>
            <motion.button
              onClick={scrollToAbout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 font-semibold rounded-xl border-2 transition-all ${
                darkMode 
                  ? 'border-slate-700 hover:border-blue-500 hover:bg-slate-800' 
                  : 'border-gray-300 hover:border-blue-500 hover:bg-gray-100'
              }`}
              style={{ fontFamily: 'Space Grotesk' }}
            >
              Explore My Work
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex justify-center gap-6"
          >
            {[
              { icon: Github, href: 'https://github.com/aymanekaidi161-prog', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/aymane-kaidi-4732a5397', label: 'LinkedIn' },
              { icon: Twitter, href: '#', label: 'Twitter' },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className={`p-3 rounded-xl transition-colors ${
                  darkMode 
                    ? 'bg-slate-800 hover:bg-slate-700 text-gray-400 hover:text-blue-400' 
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-600 hover:text-blue-600'
                }`}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={scrollToAbout}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`p-2 rounded-full ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.button>
      </motion.div>
    </section>
  )
}

export default HeroSection
