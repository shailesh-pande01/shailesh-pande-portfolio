import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';

export function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Education" 
          subtitle="My academic foundation in Computer Engineering." 
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div className="flex items-start gap-6">
            <div className="p-4 bg-blue-600 text-white rounded-2xl flex-shrink-0 shadow-md shadow-blue-600/20">
              <FiBookOpen className="w-8 h-8" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                {education.degree}
              </h3>
              <p className="text-lg font-medium text-slate-700 dark:text-slate-300">
                {education.institution}
              </p>
              <div className="inline-block px-4 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-blue-600 dark:text-blue-400 shadow-sm">
                Current CGPA: {education.cgpa}
              </div>
            </div>
          </div>

          <div className="px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-semibold text-slate-600 dark:text-slate-300 shadow-sm flex-shrink-0">
            {education.duration}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
