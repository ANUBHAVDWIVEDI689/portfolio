'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Star } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management, secure payment processing, and responsive design.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
      github: 'https://github.com/anubhav/ecommerce-platform',
      demo: 'https://ecommerce-demo.vercel.app',
      stars: 245,
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Material UI'],
      github: 'https://github.com/anubhav/task-manager',
      demo: 'https://task-manager-demo.vercel.app',
      stars: 189,
    },
    {
      title: 'AI Content Generator',
      description: 'AI-powered content generation platform with multiple language models, custom templates, and content optimization.',
      tech: ['Python', 'FastAPI', 'React', 'OpenAI', 'PostgreSQL'],
      github: 'https://github.com/anubhav/ai-content-generator',
      demo: 'https://ai-content-demo.vercel.app',
      stars: 312,
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with real-time metrics, scheduling, and multi-platform integration.',
      tech: ['Vue.js', 'Express', 'MySQL', 'Chart.js', 'Redis'],
      github: 'https://github.com/anubhav/social-dashboard',
      demo: 'https://social-dashboard-demo.vercel.app',
      stars: 156,
    },
    {
      title: 'Weather App',
      description: 'Beautiful weather application with location-based forecasts, interactive maps, and severe weather alerts.',
      tech: ['React Native', 'TypeScript', 'OpenWeather API', 'Redux', 'Maps'],
      github: 'https://github.com/anubhav/weather-app',
      demo: 'https://weather-app-demo.vercel.app',
      stars: 98,
    },
    {
      title: 'Portfolio CMS',
      description: 'Headless CMS for portfolio websites with dynamic content management, SEO optimization, and performance monitoring.',
      tech: ['Next.js', 'Prisma', 'PostgreSQL', 'Vercel', 'Cloudinary'],
      github: 'https://github.com/anubhav/portfolio-cms',
      demo: 'https://portfolio-cms-demo.vercel.app',
      stars: 421,
    },
  ]

  return (
    <section id="projects" className="py-20 bg-background/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for building amazing digital experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-lg p-6 hover:scale-105 transition-transform duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <div className="flex items-center text-foreground/60">
                  <Star className="w-4 h-4 mr-1" />
                  <span className="text-sm">{project.stars}</span>
                </div>
              </div>

              <p className="text-foreground/80 mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:border-primary transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github className="w-4 h-4" />
                  Code
                </motion.a>
                
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/anubhavdwivedi689"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg hover:border-primary transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5" />
            View More Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
