import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, 
  User, 
  Briefcase, 
  FolderOpen, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  Github,
  Linkedin,
  Download,
  ChevronDown,
  Star,
  Award,
  Zap,
  Globe,
  Database,
  Smartphone,
  Monitor,
  Layers,
  Calendar,
  Target,
  TrendingUp,
  Package
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const sections = [
    { id: 'hero', label: 'Home', icon: User },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const skills = [
    { 
      category: 'Frontend Development', 
      items: ['React.js', 'Redux', 'TypeScript', 'Material-UI', 'HTML5', 'CSS3', 'JavaScript ES6+', 'Tailwind CSS'],
      icon: Monitor,
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      category: 'Backend & Database', 
      items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs', 'Firebase'],
      icon: Database,
      color: 'from-green-500 to-emerald-500'
    },
    { 
      category: 'Tools & Technologies', 
      items: ['Git', 'GitHub', 'Webpack', 'Jest', 'GitHub Actions', 'Storybook'],
      icon: Layers,
      color: 'from-purple-500 to-pink-500'
    },
    { 
      category: 'Specializations', 
      items: ['PWA', 'SPA', 'Responsive Design', 'Performance Optimization', 'WCAG Accessibility'],
      icon: Smartphone,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const projects = [
    {
      title: 'AOTM PROOFX',
      description: 'AI-powered text and visual verification platform for ensuring accuracy in enterprise documentation with intelligent highlighting and collaborative annotation tools.',
      technologies: ['React.js', 'Redux', 'Material-UI', 'WebSocket'],
      link: 'https://pfx.aotm.ai/',
      status: 'September 2025 - Present',
      highlights: ['Side-by-side comparison', 'Real-time collaboration', 'Performance optimization'],
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      title: 'AOTM DSX',
      description: 'AI-driven text and layout editor with intelligent formatting, real-time collaboration, and comprehensive style management system.',
      technologies: ['React.js', 'Redux', 'WebSocket', 'Material-UI'],
      status: 'August 2025 - November 2025',
      highlights: ['Real-time editing', 'Conflict resolution', 'Custom styling templates'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'AOTM IDP',
      description: 'Intelligent Document Processing platform supporting 8+ industry verticals with advanced AI-driven document parsing for shipping, academic, healthcare, and legal documents.',
      technologies: ['React.js', 'Redux', 'Material-UI', 'AI/ML Integration'],
      status: 'January 2025 - March 2025',
      highlights: ['Multi-domain extraction', 'Regulatory compliance', 'Microservice architecture'],
      gradient: 'from-green-500 to-teal-500'
    },
    {
      title: 'AOTMGPT',
      description: 'AI-powered financial tool for document processing and image generation with real-time data visualization and custom chart components.',
      technologies: ['React.js', 'Context API', 'REST APIs', 'React Router'],
      link: 'https://gpt.aotm.ai',
      status: 'October 2023 - December 2024',
      highlights: ['Financial analysis', 'Custom visualizations', 'Third-party API integration'],
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Hotel Management System',
      description: 'High-performance SPA with advanced filtering, real-time updates, and responsive design achieving excellent Google Lighthouse scores.',
      technologies: ['React.js', 'Redux', 'Material-UI', 'Performance Optimization'],
      link: 'https://myhotelmatch.com/',
      status: 'December 2022 - August 2023',
      highlights: ['Advanced search', 'Real-time booking', 'Mobile-first design'],
      gradient: 'from-red-500 to-pink-500'
    },
    {
      title: 'use-fetch-response',
      description: 'Custom React hook NPM package for API requests with advanced error handling, request cancellation, and response caching mechanisms.',
      technologies: ['React Hooks', 'Axios', 'Unit Testing', 'NPM Publishing'],
      link: 'https://www.npmjs.com/package/use-fetch-response',
      status: 'Open Source',
      highlights: ['Error handling', 'Request cancellation', 'Response caching'],
      gradient: 'from-indigo-500 to-blue-500'
    }
  ];

  const experience = {
    company: 'Ninestars Information Technologies Pvt. Ltd.',
    position: 'Frontend Developer',
    duration: 'December 2022 - Present',
    achievements: [
      {
        title: 'Performance Optimization',
        description: 'Implemented code splitting and lazy loading, significantly improving load times and reducing bundle size',
        icon: Zap,
        color: 'text-yellow-400'
      },
      {
        title: 'API Integration',
        description: 'Developed robust data fetching patterns with RESTful APIs ensuring excellent uptime',
        icon: Globe,
        color: 'text-green-400'
      },
      {
        title: 'Responsive Design',
        description: 'WCAG 2.1 AA compliance and seamless cross-device functionality across all screen sizes',
        icon: Monitor,
        color: 'text-blue-400'
      },
      {
        title: 'Component Library',
        description: 'Created reusable component library increasing team productivity and UI consistency',
        icon: Layers,
        color: 'text-purple-400'
      }
    ]
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      // Calculate scroll progress
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / windowHeight) * 100;
      setScrollProgress(progress);

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 origin-left"
        style={{ scaleX: scrollProgress / 100 }}
      />
      
      {/* Animated Background Cursor Effect */}
      <motion.div
        className="fixed w-96 h-96 rounded-full pointer-events-none z-0 blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />
      
      {/* Secondary cursor effect */}
      <motion.div
        className="fixed w-64 h-64 rounded-full pointer-events-none z-0 blur-2xl opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.6) 0%, transparent 70%)',
          left: mousePosition.x - 128,
          top: mousePosition.y - 128,
        }}
        transition={{ type: "spring", damping: 20, stiffness: 150 }}
      />

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => scrollToSection('hero')}
            >
              Mohammed Rafi
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {sections.map((section) => (
                <motion.button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`px-3 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === section.id 
                      ? 'bg-blue-500/20 text-blue-400' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <section.icon className="w-4 h-4 inline mr-2" />
                  {section.label}
                </motion.button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
                whileTap={{ scale: 0.95 }}
              >
                <div className={`w-6 h-0.5 bg-white mb-1 transition-all ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <div className={`w-6 h-0.5 bg-white mb-1 transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
                <div className={`w-6 h-0.5 bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
              </motion.button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden py-4 border-t border-white/10"
              >
                {sections.map((section) => (
                  <motion.button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="flex items-center w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-white/5 rounded-lg mb-1"
                    whileTap={{ scale: 0.98 }}
                  >
                    <section.icon className="w-4 h-4 mr-3" />
                    {section.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20" />
        
        {/* Floating Elements */}
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl"
        />
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 7, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl"
        />
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center z-10 px-4"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <motion.div 
              className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 p-1"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                <User className="w-16 h-16 text-blue-400" />
              </div>
            </motion.div>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Shaik Mohammed Rafi
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto"
          >
            Frontend Developer specializing in React.js & Modern Web Technologies
          </motion.p>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg text-blue-400 mb-8"
          >
            3 Years of Professional Experience | Building Scalable SPAs & PWAs
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <motion.button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
              <ExternalLink className="w-5 h-5 inline ml-2" />
            </motion.button>
            
            <motion.button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-blue-400 text-blue-400 rounded-full font-semibold hover:bg-blue-400 hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
              <Mail className="w-5 h-5 inline ml-2" />
            </motion.button>
          </motion.div>
          
          <motion.div
            variants={itemVariants}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 mx-auto text-gray-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-lg text-gray-300 leading-relaxed">
                Frontend Developer with <span className="text-blue-400 font-semibold">3 years of professional experience</span> at 
                Ninestars Information Technologies, specializing in building responsive Single Page Applications (SPAs) 
                and Progressive Web Apps (PWAs).
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                Expert in <span className="text-purple-400 font-semibold">React.js, Redux, and Material-UI</span> with a proven track record of 
                significantly reducing load times through performance optimization and creating reusable component libraries 
                that enhance team productivity.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                Developed and published an NPM package <span className="text-green-400 font-semibold">use-fetch-response</span> that 
                substantially reduced code complexity across multiple projects, showcasing innovation and technical leadership.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-6">
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/5 backdrop-blur-lg rounded-lg p-4 border border-white/10"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Award className="w-8 h-8 text-yellow-400 mb-2" />
                  </motion.div>
                  <h3 className="font-semibold text-white mb-1">Experience</h3>
                  <p className="text-gray-400">3 Years</p>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/5 backdrop-blur-lg rounded-lg p-4 border border-white/10"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Star className="w-8 h-8 text-green-400 mb-2" />
                  </motion.div>
                  <h3 className="font-semibold text-white mb-1">Projects</h3>
                  <p className="text-gray-400">15+ Completed</p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-300"
                >
                  <MapPin className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                  <span>Bangalore, Karnataka, India</span>
                </motion.div>
                
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-300"
                >
                  <Mail className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                  <a href="mailto:smohammedrafi183@gmail.com" className="hover:text-white transition-colors">
                    smohammedrafi183@gmail.com
                  </a>
                </motion.div>
                
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-300"
                >
                  <Phone className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                  <a href="tel:+919182858413" className="hover:text-white transition-colors">
                    +91-9182858413
                  </a>
                </motion.div>
                
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center text-gray-300"
                >
                  <Linkedin className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                  <a 
                    href="https://linkedin.com/in/shaik-mohammed-rafi-b18675241" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn Profile
                  </a>
                </motion.div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="font-semibold text-white mb-3">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {['English', 'Telugu', 'Hindi'].map((lang) => (
                    <motion.span 
                      key={lang} 
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm"
                    >
                      {lang}
                    </motion.span>
                  ))}
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="font-semibold text-white mb-3">Education</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <p><span className="text-blue-400">B.Tech</span> in Computer Science - KSRM College (2019-2022)</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer group"
              >
                <motion.div 
                  className={`w-12 h-12 rounded-lg bg-gradient-to-r ${skill.color} p-3 mb-4`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <skill.icon className="w-full h-full text-white" />
                </motion.div>
                
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors">{skill.category}</h3>
                
                <div className="space-y-2">
                  {skill.items.map((item, itemIndex) => (
                    <motion.div 
                      key={item} 
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: itemIndex * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.div 
                        className="w-2 h-2 bg-blue-400 rounded-full mr-3"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: itemIndex * 0.2 }}
                      />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="md:w-1/3"
              >
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-lg mb-4">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{experience.position}</h3>
                <p className="text-blue-400 font-semibold mb-2">{experience.company}</p>
                <div className="flex items-center text-gray-400 mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{experience.duration}</span>
                </div>
                <div className="flex items-center text-green-400">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  <span className="text-sm">Currently Working</span>
                </div>
              </motion.div>
              
              <div className="md:w-2/3 grid md:grid-cols-2 gap-4">
                {experience.achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.title}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <achievement.icon className={`w-6 h-6 ${achievement.color} mb-2`} />
                    <h4 className="font-semibold text-white mb-1">{achievement.title}</h4>
                    <p className="text-gray-400 text-sm">{achievement.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />
            <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
              Showcasing enterprise-level applications built with modern web technologies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.03, 
                  y: -10,
                  rotateY: 3,
                  boxShadow: "0 25px 50px rgba(59, 130, 246, 0.3)"
                }}
                className="bg-white/5 backdrop-blur-lg rounded-xl overflow-hidden border border-white/10 hover:border-blue-400/50 transition-all duration-300 group"
              >
                <motion.div 
                  className={`h-2 bg-gradient-to-r ${project.gradient}`}
                  whileHover={{ height: 6 }}
                  transition={{ duration: 0.3 }}
                />
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    {project.link && (
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                        whileHover={{ scale: 1.2, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ExternalLink className="w-5 h-5" />
                      </motion.a>
                    )}
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="mb-4">
                    <div className="flex items-center text-xs text-gray-400 mb-2">
                      <Calendar className="w-3 h-3 mr-1" />
                      {project.status}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <motion.span 
                          key={tech} 
                          whileHover={{ scale: 1.1 }}
                          className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-1 pt-4 border-t border-white/10">
                    {project.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center text-sm text-gray-300">
                        <Target className="w-3 h-3 text-green-400 mr-2 flex-shrink-0" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* NPM Package Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-12 bg-gradient-to-r from-red-500/10 via-orange-500/10 to-yellow-500/10 backdrop-blur-lg rounded-2xl p-8 border border-orange-400/30"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center mr-4">
                  <Package className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Open Source Contribution</h3>
                  <p className="text-orange-400">Published NPM Package</p>
                </div>
              </div>
              <motion.a
                href="https://www.npmjs.com/package/use-fetch-response"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg text-white font-semibold hover:shadow-lg transition-all duration-300"
              >
                View on NPM
                <ExternalLink className="w-4 h-4 inline ml-2" />
              </motion.a>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-semibold text-white mb-2">use-fetch-response</h4>
                <p className="text-gray-300 text-sm">Custom React hook for simplified API requests with advanced features</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-semibold text-white mb-2">Key Features</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Error handling & retry logic</li>
                  <li>• Request cancellation</li>
                  <li>• Response caching</li>
                </ul>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-semibold text-white mb-2">Impact</h4>
                <p className="text-gray-300 text-sm">Reduced boilerplate code and improved development efficiency across projects</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mb-6" />
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and interesting projects. 
              Let's connect and create something amazing together!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <motion.div 
                whileHover={{ scale: 1.02, x: 5 }}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Mail className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Email Me</h3>
                <p className="text-gray-300 mb-4">Ready to discuss your next project</p>
                <a 
                  href="mailto:smohammedrafi183@gmail.com"
                  className="text-blue-400 hover:text-blue-300 transition-colors font-medium break-all"
                >
                  smohammedrafi183@gmail.com
                </a>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02, x: 5 }}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Phone className="w-8 h-8 text-green-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Call Me</h3>
                <p className="text-gray-300 mb-4">Available for phone consultations</p>
                <a 
                  href="tel:+919182858413"
                  className="text-green-400 hover:text-green-300 transition-colors font-medium"
                >
                  +91-9182858413
                </a>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02, x: 5 }}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Linkedin className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">LinkedIn</h3>
                <p className="text-gray-300 mb-4">Connect with me professionally</p>
                <a 
                  href="https://linkedin.com/in/shaik-mohammed-rafi-b18675241"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-400 transition-colors font-medium"
                >
                  View Profile →
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/10"
            >
              <h3 className="text-2xl font-bold text-white mb-6">What I Can Help You With</h3>
              
              <div className="space-y-6">
                <div>
                  <ul className="space-y-3">
                    {[
                      'React.js Web Application Development',
                      'Single Page Application (SPA) Development',
                      'Progressive Web App (PWA) Implementation',
                      'Frontend Performance Optimization',
                      'UI/UX Implementation with Material-UI',
                      'API Integration & State Management',
                      'Component Library Development',
                      'Code Review & Technical Consultation'
                    ].map((service, index) => (
                      <motion.li 
                        key={service} 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ x: 5 }}
                        className="flex items-start text-gray-300"
                      >
                        <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2 flex-shrink-0" />
                        <span className="text-sm">{service}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-6 border-t border-white/10">
                  <motion.button
                    onClick={() => window.open('mailto:smohammedrafi183@gmail.com?subject=Project Inquiry&body=Hi Mohammed, I would like to discuss a project with you.', '_blank')}
                    className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message
                    <Mail className="w-5 h-5 inline ml-2" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black/40 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="flex flex-col md:flex-row items-center justify-between mb-8">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  Shaik Mohammed Rafi
                </h3>
                <p className="text-gray-400">Frontend Developer | React.js Specialist</p>
              </div>
              
              <div className="flex items-center space-x-6">
                <motion.a
                  href="mailto:smohammedrafi183@gmail.com"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Mail className="w-6 h-6" />
                </motion.a>
                
                <motion.a
                  href="https://linkedin.com/in/shaik-mohammed-rafi-b18675241"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Linkedin className="w-6 h-6" />
                </motion.a>
                
                <motion.a
                  href="https://www.npmjs.com/package/use-fetch-response"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Package className="w-6 h-6" />
                </motion.a>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 rounded-lg p-4"
              >
                <Code className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">Clean Code</h4>
                <p className="text-gray-400 text-sm">Writing maintainable and scalable solutions</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 rounded-lg p-4"
              >
                <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">Performance</h4>
                <p className="text-gray-400 text-sm">Optimized for speed and efficiency</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 rounded-lg p-4"
              >
                <Target className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">User-Focused</h4>
                <p className="text-gray-400 text-sm">Creating exceptional user experiences</p>
              </motion.div>
            </div>
            
            <div className="pt-8 border-t border-white/10">
              <p className="text-gray-400 text-sm">
                © 2025 Shaik Mohammed Rafi. All rights reserved. | Built with React & Framer Motion
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Designed with passion for creating beautiful web experiences
              </p>
            </div>
          </motion.div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: activeSection !== 'hero' ? 1 : 0 }}
        onClick={() => scrollToSection('hero')}
        className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg z-40"
        whileHover={{ scale: 1.1, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)" }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronDown className="w-6 h-6 text-white rotate-180" />
      </motion.button>
    </div>
  );
};

export default App;