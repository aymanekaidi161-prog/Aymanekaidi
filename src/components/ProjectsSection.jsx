import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, Github, Folder, Star, Construction, Sparkles, ChevronDown } from 'lucide-react'


const projects = [
  {
    title: 'Mini E-Commerce Store',
    description: 'A fully functional React shop with Cart, Real API data, Search, and Toast Notifications.',
    tags: ['React', 'Context API', 'Axios', 'Vercel'],
    github: 'https://github.com/aymanekaidi161-prog/react-ecommerce-portfolio',
    live: 'https://react-ecommerce-portfolio.vercel.app/',
    featured: true,
    status: 'live' 
  },
  {
    title: 'AI-Powered E-Commerce',
    description: 'Smart shopping platform with personalized recommendations using machine learning algorithms.',
    tags: ['React', 'Python', 'MongoDB', 'TensorFlow'],
    github: '#',
    live: '#',
    featured: true,
    status: 'coming-soon'
  },
  {
    title: 'Collaborative Code Editor',
    description: 'Real-time collaborative coding environment with live preview and code execution.',
    tags: ['Next.js', 'Socket.io', 'TypeScript', 'Docker'],
    github: '#',
    live: '#',
    featured: true,
    status: 'coming-soon'
  },
  {
    title: 'Health & Fitness Tracker',
    description: 'Comprehensive wellness app with workout plans, nutrition tracking, and AI coaching.',
    tags: ['React Native', 'Node.js', 'PostgreSQL', 'GraphQL'],
    github: '#',
    live: '#',
    featured: true,
    status: 'coming-soon'
  },
  {
    title: 'Task Management Tool',
    description: 'Collaborative project management tool with drag-and-drop and team features.',
    tags: ['React', 'TypeScript', 'Firebase', 'Tailwind'],
    github: '#',
    live: '#',
    featured: false,
    status: 'coming-soon'
  },
  {
    title: 'Weather Dashboard',
    description: 'Beautiful weather app with location-based forecasts and data visualization.',
    tags: ['React', 'Chart.js', 'OpenWeather API'],
    github: '#',
    live: '#',
    featured: false,
    status: 'coming-soon'
  },
]

function ProjectsSection({ darkMode }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [showAll, setShowAll] = useState(false)

  const displayedProjects = showAll ? projects : projects.slice(0, 3)

  return (
    <section id="projects" className="relative py-24 md:py-40 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${darkMode ? '#3b82f6' : '#1d4ed8'} 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <Sparkles className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            <span className={`font-mono text-sm tracking-wider ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              0x03 // PROJECT_PORTFOLIO
            </span>
          </div>

          <h2 className={`text-5xl md:text-7xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            <span className="relative">
              <span className="relative z-10">Featured Projects</span>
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

          <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            A showcase of innovative solutions and creative implementations
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative rounded-3xl overflow-hidden ${
                darkMode 
                  ? 'bg-slate-900/70 border border-slate-800 hover:border-blue-500/50' 
                  : 'bg-white/80 border border-gray-200 hover:border-blue-400/50'
              } backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300`}
            >
              {/* Project Header */}
              <div className={`aspect-video relative overflow-hidden ${
                darkMode ? 'bg-gradient-to-br from-slate-800 to-slate-900' : 'bg-gradient-to-br from-gray-100 to-gray-200'
              }`}>
                
                {/* Placeholder or Image Logic */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                  <Folder className={`w-16 h-16 mb-4 ${darkMode ? 'text-blue-500/40' : 'text-blue-400/50'}`} />
                  <div className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    <p className="font-mono text-sm">Project Preview</p>
                    <p className="text-xs mt-1">{project.status === 'coming-soon' ? 'Coming Soon' : 'Live Project'}</p>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 flex items-center justify-center ${
                  darkMode ? 'bg-slate-900/80' : 'bg-white/90'
                } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                  <div className="text-center p-6">
                    {project.status === 'coming-soon' ? (
                      <>
                        <Construction className={`w-12 h-12 mx-auto mb-3 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
                        <p className={`font-medium mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          In Development
                        </p>
                        <div className="flex gap-3 justify-center">
                           {/* Coming Soon Buttons */}
                          <button disabled className={`px-4 py-2 rounded-lg text-sm font-medium cursor-not-allowed ${darkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>
                            Processing...
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <Folder className={`w-12 h-12 mx-auto mb-3 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
                        <p className={`font-medium mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          View Project
                        </p>
                        <div className="flex gap-3 justify-center">
                          <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                              darkMode 
                                ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/30' 
                                : 'bg-blue-100 text-blue-600 hover:bg-blue-200 border border-blue-200'
                            }`}
                            href={project.github}
                            target="_blank" rel="noopener noreferrer"
                          >
                            <span className="flex items-center gap-2">
                              <Github className="w-4 h-4" />
                              Code
                            </span>
                          </motion.a>
                          <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                              darkMode 
                                ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30' 
                                : 'bg-green-100 text-green-600 hover:bg-green-200 border border-green-200'
                            }`}
                            href={project.live}
                            target="_blank" rel="noopener noreferrer"
                          >
                            <span className="flex items-center gap-2">
                              <ExternalLink className="w-4 h-4" />
                              Live Demo
                            </span>
                          </motion.a>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Status Badge */}
                {project.status === 'coming-soon' && (
                  <div className="absolute top-4 right-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      darkMode 
                        ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' 
                        : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                    }`}>
                      <Construction className="w-3 h-3" />
                      Coming Soon
                    </span>
                  </div>
                )}

                {/* Featured Badge */}
                {project.featured && (
                  <div className={`absolute ${project.status === 'coming-soon' ? 'top-4 left-4' : 'top-4 right-4'}`}>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      darkMode 
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                        : 'bg-blue-100 text-blue-600 border border-blue-200'
                    }`}>
                      <Star className="w-3 h-3" />
                      Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {project.title}
                </h3>
                <p className={`text-sm mb-6 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        darkMode 
                          ? 'bg-slate-800 text-gray-300 border border-slate-700' 
                          : 'bg-gray-100 text-gray-700 border border-gray-200'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show More Button */}
        {projects.length > 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-16"
          >
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-200 ${
                darkMode 
                  ? 'bg-gradient-to-r from-blue-500/10 to-cyan-500/10 text-blue-400 hover:from-blue-500/20 hover:to-cyan-500/20 border border-blue-500/30' 
                  : 'bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-600 hover:from-blue-100 hover:to-cyan-100 border border-blue-200'
              }`}
            >
              <span className="flex items-center gap-2">
                {showAll ? 'Show Less Projects' : 'View All Projects'}
                <motion.span
                  animate={{ rotate: showAll ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.span>
              </span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default ProjectsSection
