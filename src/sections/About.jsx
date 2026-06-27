import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { portfolioData } from '../data/portfolioData';

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="About Me" 
          subtitle="Get to know my background, passion, and what drives my software development journey." 
        />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6"
        >
          {about.paragraphs.map((text, index) => (
            <p key={index} className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              {text}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
