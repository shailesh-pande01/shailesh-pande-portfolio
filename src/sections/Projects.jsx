import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Featured Projects" 
          subtitle="Real-world full-stack web applications built with scalable architecture." 
        />

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Placeholder Screenshot Area */}
              <div className={`lg:col-span-5 bg-gradient-to-br ${project.placeholderBg} p-8 flex flex-col justify-center items-center relative min-h-[280px] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800`}>
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg text-center max-w-xs">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white mx-auto flex items-center justify-center font-bold text-xl mb-3">
                    {project.id}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{project.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Interactive Application View Placeholder</p>
                </div>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold tracking-wide uppercase border border-blue-200 dark:border-blue-800">
                    {project.techStack}
                  </span>
                  
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  
                  <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="pt-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                      Key Features
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature) => (
                        <div key={feature} className="flex items-center text-sm text-slate-700 dark:text-slate-300 gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={project.liveDemo}
                    className="inline-flex items-center px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors gap-2 text-sm shadow-sm"
                  >
                    Live Demo
                    <FiExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors gap-2 text-sm border border-slate-200 dark:border-slate-700"
                  >
                    GitHub
                    <FiGithub className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
