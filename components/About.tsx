'use client'

import { motion } from 'framer-motion'
import { Code2, Database, Globe, Smartphone, Server, Palette } from 'lucide-react'

const About = () => {
  const skills = [
    { name: 'Frontend', icon: Code2, items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { name: 'Backend', icon: Server, items: ['Node.js', 'Express', 'Python', 'PostgreSQL'] },
    { name: 'Database', icon: Database, items: ['MySQL', 'MongoDB', 'Redis', 'PostgreSQL'] },
    { name: 'Mobile', icon: Smartphone, items: ['React Native', 'Flutter', 'iOS', 'Android'] },
    { name: 'Design', icon: Palette, items: ['Figma', 'Adobe XD', 'UI/UX', 'Responsive Design'] },
    { name: 'Web', icon: Globe, items: ['HTML5', 'CSS3', 'JavaScript', 'SEO'] },
  ]

  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-4">Building Digital Experiences</h3>
            <p className="text-foreground/80 mb-6">
              Hi, I'm Anubhav Dwivedi, a passionate full-stack developer with a keen eye for 
              design and a love for creating seamless user experiences. With expertise in modern 
              web technologies, I transform ideas into elegant, functional applications.
            </p>
            <p className="text-foreground/80 mb-6">
              My journey in web development started with curiosity and has evolved into a 
              career where I get to solve complex problems and build innovative solutions. 
              I believe in writing clean, maintainable code and staying updated with the latest 
              industry trends.
            </p>
            <p className="text-foreground/80">
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or sharing knowledge with the developer community.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6">Skills & Expertise</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass p-4 rounded-lg hover:scale-105 transition-transform duration-200"
                >
                  <div className="flex items-center mb-3">
                    <skill.icon className="w-5 h-5 text-primary mr-2" />
                    <h4 className="font-medium">{skill.name}</h4>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: '3+', label: 'Years Experience' },
            { number: '50+', label: 'Projects Completed' },
            { number: '20+', label: 'Happy Clients' },
            { number: '10+', label: 'Technologies' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-lg border border-border"
            >
              <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
              <div className="text-sm text-foreground/60">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
