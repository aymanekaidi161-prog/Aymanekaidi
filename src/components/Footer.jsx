import { motion } from 'framer-motion'
import { Code2, Heart, ArrowUp, Mail } from 'lucide-react'
import { useState } from 'react'

function Footer({ darkMode }) {
  const [emailCopied, setEmailCopied] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('aymane@dev.com')
      setEmailCopied(true)
      setTimeout(() => setEmailCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy email:', err)
    }
  }

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -bottom-20 -left-20 w-96 h-96 rounded-full blur-3xl ${
          darkMode ? 'bg-blue-500/5' : 'bg-blue-300/10'
        }`} />
        <div className={`absolute -top-20 -right-20 w-96 h-96 rounded-full blur-3xl ${
          darkMode ? 'bg-purple-500/5' : 'bg-purple-300/10'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12 md:py-16">
          <div className="grid md:grid-cols-3 gap-10 md:gap-16">
            {/* Brand Column */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <div className={`p-3 rounded-xl ${
                  darkMode ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20' : 'bg-gradient-to-br from-blue-100 to-cyan-100'
                }`}>
                  <Code2 className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Aymane Kaidi
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Full Stack Developer
                  </p>
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
              >
                Creating beautiful, functional web experiences with modern technologies and creative solutions.
              </motion.p>

              {/* Email Copy */}
             
            </div>

            {/* Quick Links */}
            <div>
              <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <a
                      href={link.href}
                      className={`flex items-center gap-2 group text-sm transition-all duration-200 ${
                        darkMode 
                          ? 'text-gray-400 hover:text-blue-400' 
                          : 'text-gray-600 hover:text-blue-600'
                      }`}
                    >
                      <span className={`w-1 h-1 rounded-full ${
                        darkMode 
                          ? 'bg-blue-500 opacity-0 group-hover:opacity-100' 
                          : 'bg-blue-400 opacity-0 group-hover:opacity-100'
                      } transition-opacity duration-200`} />
                      <span>{link.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Column */}
            <div>
              <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Technologies
              </h3>
              <div className="mb-6">
                <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  This portfolio is built with:
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Tailwind CSS', 'Framer Motion', 'Vite'].map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 text-xs rounded-full font-medium ${
                        darkMode 
                          ? 'bg-slate-800 text-gray-300 border border-slate-700' 
                          : 'bg-gray-100 text-gray-700 border border-gray-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact Note */}
              <div className={`p-4 rounded-xl ${
                darkMode 
                  ? 'bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-blue-800/30' 
                  : 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200'
              }`}>
                <h4 className={`font-bold mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  💬 Let's Connect
                </h4>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Feel free to reach out for collaborations or just to say hello!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`h-px ${darkMode ? 'bg-gradient-to-r from-transparent via-slate-700 to-transparent' : 'bg-gradient-to-r from-transparent via-gray-200 to-transparent'}`} />

        {/* Bottom Bar */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
            >
              <p className="flex items-center gap-2">
                <span>© {new Date().getFullYear()} Aymane Kaidi</span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1">
                  Made with
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Heart className="w-4 h-4 text-red-500 fill-current" />
                  </motion.span>
                  and coffee
                </span>
              </p>
            </motion.div>

            {/* Links */}
            <div className="flex items-center gap-6">
              <a 
                href="#privacy" 
                className={`text-sm transition-colors ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-800'}`}
              >
                Privacy
              </a>
              <a 
                href="#terms" 
                className={`text-sm transition-colors ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-800'}`}
              >
                Terms
              </a>
              <a 
                href="#cookies" 
                className={`text-sm transition-colors ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-800'}`}
              >
                Cookies
              </a>
            </div>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                darkMode 
                  ? 'bg-slate-900/50 border border-slate-700 text-gray-400 hover:text-blue-400 hover:border-blue-500/50' 
                  : 'bg-white/80 border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-400/50'
              }`}
            >
              <span className="text-sm font-medium">Back to Top</span>
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowUp className="w-4 h-4" />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className={`absolute w-1 h-1 rounded-full ${
              i % 2 === 0 
                ? darkMode ? 'bg-blue-500' : 'bg-blue-400'
                : darkMode ? 'bg-purple-500' : 'bg-purple-400'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </footer>
  )
}

export default Footer