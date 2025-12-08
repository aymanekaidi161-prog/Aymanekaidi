import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react'

function ContactSection({ darkMode }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    message: '' 
  })
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    message: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Frontend validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        message: 'Please fill in all fields'
      })
      return
    }

    if (!formData.email.includes('@')) {
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        message: 'Please enter a valid email address'
      })
      return
    }

    setFormStatus({ 
      submitting: true, 
      success: false, 
      error: false,
      message: ''
    })

    // Simulate form submission (without backend)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Success simulation
    setFormStatus({
      submitting: false,
      success: true,
      error: false,
      message: 'Message sent successfully! I\'ll get back to you soon.'
    })
    
    // Clear form
    setFormData({ name: '', email: '', message: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setFormStatus(prev => ({ ...prev, success: false, message: '' }))
    }, 5000)
  }

  const contactInfo = [
    { 
      icon: Mail, 
      label: 'Email', 
      value: 'aymanekaidi161@gmail.com', 
      href: 'mailto:aymanekaidi161@gmail.com',
      copyable: true
    },
    { 
      icon: Phone, 
      label: 'Phone', 
      value: '+212 6 25 59 47 26', 
      href: 'tel:+212625594726',
      copyable: true
    },
    { 
      icon: MapPin, 
      label: 'Location', 
      value: 'Morocco', 
      href: '#',
      copyable: false
    },
  ]

  const socialLinks = [
    { 
      icon: Github, 
      href: 'https://github.com/aymanekaidi161-prog', 
      label: 'GitHub',
      color: darkMode ? 'hover:text-gray-300' : 'hover:text-gray-800'
    },
    { 
      icon: Linkedin, 
      href: 'https://www.linkedin.com/in/aymane-kaidi-4732a5397', 
      label: 'LinkedIn',
      color: darkMode ? 'hover:text-blue-400' : 'hover:text-blue-600'
    },
    { 
      icon: Twitter, 
      href: 'https://twitter.com/yourusername', 
      label: 'Twitter',
      color: darkMode ? 'hover:text-cyan-400' : 'hover:text-cyan-600'
    },
  ]

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      alert('Copied to clipboard!')
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  return (
    <section id="contact" className="relative py-16 md:py-24 lg:py-40 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(90deg, transparent 49px, ${darkMode ? 'rgba(59, 130, 246, 0.05)' : 'rgba(37, 99, 235, 0.03)'} 49px, ${darkMode ? 'rgba(59, 130, 246, 0.05)' : 'rgba(37, 99, 235, 0.03)'} 50px, transparent 50px)`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header - Responsive */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
            <MessageSquare className={`w-6 h-6 md:w-8 md:h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            <span className={`font-mono text-xs md:text-sm tracking-wider ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              0x04 // GET_IN_TOUCH
            </span>
          </div>
          
          <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            <span className="relative">
              <span className="relative z-10">Contact Me</span>
              <motion.span
                className={`absolute -bottom-1 md:-bottom-2 left-0 h-2 md:h-3 w-full ${
                  darkMode ? 'bg-gradient-to-r from-blue-500/30 to-cyan-500/30' : 'bg-gradient-to-r from-blue-400/30 to-cyan-400/30'
                }`}
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </span>
          </h2>
          
          <p className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Let's collaborate on your next project. I'm just a message away!
          </p>
        </motion.div>

        {/* Main Content - Responsive Grid */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-24">
          {/* Contact Form - Responsive Padding */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Form Card */}
            <div className={`p-6 sm:p-8 rounded-2xl md:rounded-3xl ${
              darkMode 
                ? 'bg-slate-900/80 border border-slate-800' 
                : 'bg-white/90 border border-gray-200'
            } shadow-xl md:shadow-2xl`}>
              <h3 className={`text-xl md:text-2xl font-bold mb-6 md:mb-8 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className={`w-full px-4 py-3 rounded-lg md:rounded-xl border transition-all duration-200 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                    } outline-none text-sm md:text-base`}
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className={`w-full px-4 py-3 rounded-lg md:rounded-xl border transition-all duration-200 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                    } outline-none text-sm md:text-base`}
                    placeholder="you@example.com"
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Your Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className={`w-full px-4 py-3 rounded-lg md:rounded-xl border transition-all duration-200 resize-none ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                    } outline-none text-sm md:text-base`}
                    placeholder="Tell me about your project, ideas, or questions..."
                  />
                </div>

                {/* Status Messages */}
                {formStatus.message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 md:p-4 rounded-lg md:rounded-xl flex items-center gap-2 md:gap-3 ${
                      formStatus.success
                        ? darkMode 
                          ? 'bg-green-500/10 border border-green-500/30' 
                          : 'bg-green-50 border border-green-200'
                        : darkMode 
                          ? 'bg-red-500/10 border border-red-500/30' 
                          : 'bg-red-50 border border-red-200'
                    }`}
                  >
                    {formStatus.success ? (
                      <CheckCircle className={`w-4 h-4 md:w-5 md:h-5 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                    ) : (
                      <AlertCircle className={`w-4 h-4 md:w-5 md:h-5 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                    )}
                    <span className={`text-xs md:text-sm ${formStatus.success ? (darkMode ? 'text-green-300' : 'text-green-700') : (darkMode ? 'text-red-300' : 'text-red-700')}`}>
                      {formStatus.message}
                    </span>
                  </motion.div>
                )}
                
                <motion.button
                  type="submit"
                  disabled={formStatus.submitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 md:py-4 font-semibold rounded-lg md:rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm md:text-base ${
                    formStatus.submitting
                      ? darkMode 
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 shadow-lg'
                  }`}
                >
                  {formStatus.submitting ? (
                    <>
                      <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 md:w-5 md:h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info & Social - Responsive */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8 md:space-y-10"
          >
            {/* Contact Info Cards */}
            <div>
              <h3 className={`text-xl md:text-2xl font-bold mb-4 md:mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Direct Contact
              </h3>
              <div className="space-y-3 md:space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className={`p-4 md:p-5 rounded-xl md:rounded-2xl border transition-all duration-200 ${
                      darkMode 
                        ? 'bg-slate-900/50 border-slate-800 hover:border-blue-500/50' 
                        : 'bg-white/80 border-gray-200 hover:border-blue-400/50'
                    } cursor-pointer`}
                    onClick={() => item.copyable && copyToClipboard(item.value)}
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className={`p-2 md:p-3 rounded-lg md:rounded-xl ${
                        darkMode ? 'bg-blue-500/20' : 'bg-blue-100'
                      }`}>
                        <item.icon className={`w-4 h-4 md:w-6 md:h-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs md:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {item.label}
                        </p>
                        <p className={`font-medium text-sm md:text-base truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                          {item.value}
                        </p>
                      </div>
                      {item.copyable && (
                        <span className={`text-xs px-2 py-1 rounded hidden sm:inline-block ${
                          darkMode ? 'text-gray-400 bg-slate-800' : 'text-gray-500 bg-gray-100'
                        }`}>
                          Click to copy
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links - Fully Responsive Grid */}
            <div>
              <h3 className={`text-xl md:text-2xl font-bold mb-4 md:mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Connect Online
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 md:p-4 rounded-xl border flex flex-col items-center gap-2 transition-all duration-200 ${
                      darkMode 
                        ? 'bg-slate-900/50 border-slate-800 hover:bg-slate-800' 
                        : 'bg-white/80 border-gray-200 hover:bg-gray-100'
                    } ${social.color}`}
                  >
                    <social.icon className="w-5 h-5 md:w-6 md:h-6" />
                    <span className="text-xs font-medium text-center">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Response Time - Responsive */}
            <div className={`p-4 md:p-6 rounded-xl md:rounded-2xl ${
              darkMode 
                ? 'bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-blue-800/30' 
                : 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg md:text-xl">⚡</span>
                <h4 className={`font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  Quick Response
                </h4>
              </div>
              <p className={`text-xs md:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                I typically respond within 24 hours. For urgent matters, 
                feel free to use the phone number above.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Spacing for Mobile */}
        <div className="h-8 md:h-12 lg:h-0"></div>
      </div>
    </section>
  )
}

export default ContactSection