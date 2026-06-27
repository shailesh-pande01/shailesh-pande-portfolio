import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';

export function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Experience" 
          subtitle="My professional contributions, web development roles, and open-source involvement." 
        />

        <div className="relative border-l-2 border-blue-200 dark:border-slate-800 ml-4 sm:ml-6 pl-8 sm:pl-12 space-y-16">
          {experience.map((item, index) => (
            <motion.div
              key={item.organization}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] sm:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-blue-600 border-4 border-white dark:border-slate-900 shadow-sm flex items-center justify-center"></div>

              <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {item.organization}
                    </h3>
                    <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1">
                      {item.role}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-base text-slate-700 dark:text-slate-300 gap-3">
                      <FiCheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-500 flex-shrink-0 mt-1" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
