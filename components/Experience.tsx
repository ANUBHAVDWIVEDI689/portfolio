'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      period: 'Jan 2022 - Present',
      description: 'Lead development of enterprise web applications using modern tech stack. Mentored junior developers and implemented best practices for code quality and performance.',
      achievements: [
        'Reduced application load time by 40% through optimization',
        'Led a team of 5 developers on major projects',
        'Implemented CI/CD pipelines improving deployment efficiency',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      location: 'New York, NY',
      period: 'Jun 2020 - Dec 2021',
      description: 'Developed and maintained multiple client projects using React, Node.js, and various databases. Collaborated with cross-functional teams to deliver high-quality solutions.',
      achievements: [
        'Built 10+ responsive web applications',
        'Improved code coverage from 60% to 85%',
        'Integrated third-party APIs and payment systems',
      ],
    },
    {
      title: 'Frontend Developer',
      company: 'Creative Agency',
      location: 'Austin, TX',
      period: 'Mar 2019 - May 2020',
      description: 'Focused on creating beautiful and functional user interfaces. Worked closely with designers to implement pixel-perfect designs and smooth animations.',
      achievements: [
        'Developed responsive designs for 15+ client websites',
        'Improved user engagement by 25% through UX improvements',
        'Implemented accessibility features meeting WCAG 2.1 standards',
      ],
    },
    {
      title: 'Junior Web Developer',
      company: 'StartUp Hub',
      location: 'Remote',
      period: 'Aug 2018 - Feb 2019',
      description: 'Started my professional journey learning and growing as a developer. Contributed to various projects and gained experience in modern web development.',
      achievements: [
        'Learned and implemented React and TypeScript',
        'Participated in agile development processes',
        'Built RESTful APIs and database schemas',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            My professional journey and the roles that have shaped me as a developer.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />

                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ml-8 md:ml-0`}>
                  <div className="glass p-6 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-foreground/60 mb-3">
                      <span className="font-medium">{exp.company}</span>
                      <span className="hidden sm:inline">•</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                      <span className="hidden sm:inline">•</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <p className="text-foreground/80 mb-4">
                      {exp.description}
                    </p>

                    <div className="space-y-2">
                      <h4 className="font-medium text-sm text-primary">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
