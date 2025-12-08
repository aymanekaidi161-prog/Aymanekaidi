import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  Code, Cpu, Database, Layout, Server, 
  GitBranch, Zap, Shield, Terminal, Layers,
  Github, Lock, TrendingUp, Users, Figma,
  Brain, Target, Lightbulb, Puzzle
} from 'lucide-react'

const skillsData = {
  'Technical Development': {
    icon: <Code className="w-6 h-6" />,
    skills: [
      { 
        name: 'React', 
        description: 'Modern component architecture with hooks and context API', 
        tags: ['Components', 'Hooks', 'Context', 'Router'] 
      },
      { 
        name: 'JavaScript', 
        description: 'ES6+ features, async programming, and DOM manipulation', 
        tags: ['ES6+', 'Async', 'Modules'] 
      },
      { 
        name: 'PHP & Laravel', 
        description: 'Backend development with MVC architecture and REST APIs', 
        tags: ['MVC', 'REST', 'Eloquent'] 
      },
      { 
        name: 'Databases', 
        description: 'MySQL and MongoDB for structured and unstructured data', 
        tags: ['MySQL', 'MongoDB', 'Queries'] 
      },
    ]
  },
  'Design & Creativity': {
    icon: <Figma className="w-6 h-6" />,
    skills: [
      { 
        name: 'Figma', 
        description: 'UI/UX design, prototyping, and design systems', 
        tags: ['UI Design', 'Prototyping', 'Wireframing'] 
      },
      { 
        name: 'Creative Mindset', 
        description: 'Innovative solutions and unique user experiences', 
        tags: ['Innovation', 'UX Focus', 'Visual Design'] 
      },
      { 
        name: 'Problem Solving', 
        description: 'Analytical thinking and systematic approach to challenges', 
        tags: ['Analysis', 'Logic', 'Debugging'] 
      },
      { 
        name: 'HTML/CSS', 
        description: 'Semantic markup and modern responsive design', 
        tags: ['Semantic', 'Responsive', 'Animations'] 
      },
    ]
  },
  'Tools & Methodologies': {
    icon: <GitBranch className="w-6 h-6" />,
    skills: [
      { 
        name: 'GitHub', 
        description: 'Version control, collaborative workflows, and CI/CD', 
        tags: ['Git Flow', 'CI/CD', 'Collaboration'] 
      },
      { 
        name: 'Agile Methods', 
        description: 'Scrum framework and iterative development cycles', 
        tags: ['Scrum', 'Sprints', 'Planning'] 
      },
      { 
        name: 'UML Design', 
        description: 'System architecture and process visualization', 
        tags: ['Diagrams', 'Architecture', 'Documentation'] 
      },
      { 
        name: 'Python Scripting', 
        description: 'Automation and data processing scripts', 
        tags: ['Automation', 'Scripting', 'Data'] 
      },
    ]
  },
  'Special Expertise': {
    icon: <Brain className="w-6 h-6" />,
    skills: [
      { 
        name: 'Entrepreneurship', 
        description: 'Product strategy and business development mindset', 
        tags: ['Strategy', 'Business', 'MVP'] 
      },
      { 
        name: 'Cybersecurity', 
        description: 'Security fundamentals and best practices', 
        tags: ['Security', 'OWASP', 'Best Practices'] 
      },
      { 
        name: 'Critical Thinking', 
        description: 'Logical analysis and decision making', 
        tags: ['Analysis', 'Logic', 'Decision'] 
      },
      { 
        name: 'Adaptability', 
        description: 'Quick learning and technology adaptation', 
        tags: ['Learning', 'Flexibility', 'Growth'] 
      },
    ]
  }
}

function SkillsSection({ darkMode }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [activeSkill, setActiveSkill] = useState(null)

  const particleColors = darkMode 
    ? ['#3b82f6', '#06b6d4', '#8b5cf6', '#10b981']
    : ['#1d4ed8', '#0891b2', '#7c3aed', '#059669']

  // Skill badges with emojis
  const skillBadges = [
    { name: 'React', emoji: '⚛️', color: 'bg-cyan-500/20', border: 'border-cyan-500/30' },
    { name: 'Figma', emoji: '🎨', color: 'bg-pink-500/20', border: 'border-pink-500/30' },
    { name: 'GitHub', emoji: '🐙', color: 'bg-gray-800/20', border: 'border-gray-700/30' },
    { name: 'Problem Solver', emoji: '🧩', color: 'bg-purple-500/20', border: 'border-purple-500/30' },
    { name: 'Creative Mind', emoji: '✨', color: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
    { name: 'Entrepreneur', emoji: '🚀', color: 'bg-green-500/20', border: 'border-green-500/30' },
    { name: 'Security', emoji: '🛡️', color: 'bg-red-500/20', border: 'border-red-500/30' },
    { name: 'Agile', emoji: '🔄', color: 'bg-blue-500/20', border: 'border-blue-500/30' },
  ]

  // Problem solving approach
  const problemSolvingApproach = [
    {
      step: '01',
      title: 'Understand',
      description: 'Deeply analyze the problem',
      icon: <Brain className="w-5 h-5" />
    },
    {
      step: '02',
      title: 'Plan',
      description: 'Create structured solution',
      icon: <Target className="w-5 h-5" />
    },
    {
      step: '03',
      title: 'Create',
      description: 'Implement with best practices',
      icon: <Code className="w-5 h-5" />
    },
    {
      step: '04',
      title: 'Optimize',
      description: 'Refine and improve solution',
      icon: <Zap className="w-5 h-5" />
    }
  ]

  return (
    <section id="skills" className="relative py-24 md:py-40 overflow-hidden" ref={ref}>
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              background: particleColors[Math.floor(Math.random() * particleColors.length)],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.cos(i) * 25, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Creative Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, ${darkMode ? '#8b5cf6' : '#7c3aed'} 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <Lightbulb className={`w-8 h-8 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
            <span className={`font-mono text-sm tracking-wider ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
               0x02 // CREATIVITY × TECHNOLOGY × INNOVATION
            </span>
          </div>
          
          <h2 className={`text-5xl md:text-7xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            <span className="relative">
              <span className="relative z-10">Skills & Expertise</span>
              <motion.span
                className={`absolute -bottom-2 left-0 h-3 w-full ${
                  darkMode ? 'bg-gradient-to-r from-blue-500/30 to-purple-500/30' : 'bg-gradient-to-r from-blue-400/30 to-purple-400/30'
                }`}
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </span>
          </h2>
          
          <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Combining technical expertise with creative problem-solving and entrepreneurial mindset
          </p>
        </motion.div>

        {/* Skill Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {skillBadges.map((badge, index) => (
            <motion.div
              key={badge.name}
              whileHover={{ scale: 1.05, y: -3 }}
              className={`px-5 py-3 rounded-full flex items-center gap-2 backdrop-blur-sm border ${badge.color} ${badge.border} ${
                darkMode ? 'text-white' : 'text-slate-900'
              } cursor-default shadow-lg`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
            >
              <span className="text-lg">{badge.emoji}</span>
              <span className="font-semibold">{badge.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Problem Solving Approach */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className={`mb-16 p-8 rounded-3xl backdrop-blur-sm ${
            darkMode 
              ? 'bg-slate-900/50 border border-slate-800' 
              : 'bg-white/50 border border-gray-200'
          }`}
        >
          <div className="flex items-center gap-3 mb-8">
            <Puzzle className={`w-8 h-8 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
            <h3 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Problem Solving Methodology
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {problemSolvingApproach.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className={`p-6 rounded-2xl backdrop-blur-sm ${
                  darkMode 
                    ? 'bg-slate-800/50 border border-slate-700 hover:border-purple-500/50' 
                    : 'bg-white/80 border border-gray-200 hover:border-purple-400/50'
                } transition-all duration-300`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-2 rounded-lg ${
                    darkMode ? 'bg-purple-500/20' : 'bg-purple-100'
                  }`}>
                    <span className={`font-mono font-bold text-lg ${
                      darkMode ? 'text-purple-400' : 'text-purple-600'
                    }`}>
                      {step.step}
                    </span>
                  </div>
                  <div className={`p-2 rounded-lg ${
                    darkMode ? 'bg-blue-500/20' : 'bg-blue-100'
                  }`}>
                    <div className={darkMode ? 'text-blue-400' : 'text-blue-600'}>
                      {step.icon}
                    </div>
                  </div>
                </div>
                <h4 className={`font-bold text-xl mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {step.title}
                </h4>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {Object.entries(skillsData).map(([category, data], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + categoryIndex * 0.2 }}
              className="relative group"
            >
              {/* Category Card */}
              <div className={`p-8 rounded-3xl backdrop-blur-sm ${
                darkMode 
                  ? 'bg-slate-900/70 border border-slate-800 hover:border-blue-500/50' 
                  : 'bg-white/80 border border-gray-200 hover:border-blue-400/50'
              } shadow-2xl hover:shadow-3xl transition-all duration-500`}>
                
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`p-3 rounded-2xl ${
                    darkMode 
                      ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20' 
                      : 'bg-gradient-to-br from-blue-100 to-cyan-100'
                  }`}>
                    <div className={`${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      {data.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {category}
                    </h3>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                      {data.skills.length} core competencies
                    </p>
                  </div>
                </div>

                {/* Skills List */}
                <div className="space-y-6">
                  {data.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      onMouseEnter={() => setActiveSkill(`${category}-${skill.name}`)}
                      onMouseLeave={() => setActiveSkill(null)}
                      className={`p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                        activeSkill === `${category}-${skill.name}`
                          ? darkMode 
                            ? 'bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30' 
                            : 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-400/30'
                          : darkMode 
                            ? 'bg-slate-800/50 border border-slate-700/50' 
                            : 'bg-white/50 border border-gray-200'
                      }`}
                      whileHover={{ 
                        scale: 1.02,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`w-3 h-3 rounded-full ${
                              skillIndex === 0 ? 'bg-blue-500' :
                              skillIndex === 1 ? 'bg-cyan-500' :
                              skillIndex === 2 ? 'bg-purple-500' : 'bg-green-500'
                            }`} />
                            <h4 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                              {skill.name}
                            </h4>
                          </div>
                          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {skill.description}
                          </p>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {skill.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-3 py-1 text-xs rounded-full font-medium ${
                              darkMode 
                                ? 'bg-slate-800 text-gray-300 border border-slate-700' 
                                : 'bg-gray-100 text-gray-700 border border-gray-200'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Corner Accent */}
              <div className={`absolute -top-3 -right-3 w-6 h-6 rounded-tr-2xl rounded-bl-2xl ${
                darkMode 
                  ? 'bg-gradient-to-br from-blue-500 to-cyan-500' 
                  : 'bg-gradient-to-br from-blue-400 to-cyan-400'
              }`} />
            </motion.div>
          ))}
        </div>

        {/* Creative & Technical Balance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.6 }}
          className={`mt-20 p-8 rounded-3xl backdrop-blur-sm ${
            darkMode 
              ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-slate-800' 
              : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-gray-200'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Creative Side */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Figma className={`w-8 h-8 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
                <div>
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Creative Design
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    UI/UX with Figma expertise
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  'Wireframing and prototyping',
                  'Design systems and components',
                  'User experience research',
                  'Visual design principles',
                  'Creative problem-solving'
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 1.7 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className={`w-2 h-2 rounded-full ${darkMode ? 'bg-pink-500' : 'bg-pink-400'}`} />
                    <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technical Side */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Code className={`w-8 h-8 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                <div>
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Technical Execution
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Code to production deployment
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  'Full-stack development',
                  'Database design & optimization',
                  'API development & integration',
                  'Performance optimization',
                  'Security implementation'
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 1.7 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className={`w-2 h-2 rounded-full ${darkMode ? 'bg-cyan-500' : 'bg-cyan-400'}`} />
                    <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 2 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3">
            <Lightbulb className={`w-5 h-5 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
            <span className={`font-mono text-sm italic ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
              "Creativity is intelligence having fun." - Albert Einstein
            </span>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-2 h-2 rounded-full ${i % 2 === 0 ? 'bg-blue-500/20' : 'bg-purple-500/20'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 20, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </section>
  )
}

export default SkillsSection