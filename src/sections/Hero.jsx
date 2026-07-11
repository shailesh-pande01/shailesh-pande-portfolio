import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

export function Hero() {
  const { hero, contact } = portfolioData;

  return (
    <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8 order-2 lg:order-1"
          >
            <div className="space-y-4">
              <p className="text-blue-600 dark:text-blue-500 font-semibold tracking-wide uppercase text-sm">
                {hero.title}
              </p>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">
                {hero.name}
              </h1>
              <blockquote className="text-xl sm:text-2xl font-medium text-slate-700 dark:text-slate-300 border-l-4 border-blue-600 pl-4 py-1 my-6 bg-slate-50 dark:bg-slate-800/50 rounded-r-lg">
                "{hero.tagline}"
              </blockquote>
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              {hero.intro}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all gap-2 text-base"
              >
                View Projects
                <FiArrowRight className="w-5 h-5" />
              </a>
              <a
                href={contact.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-all gap-2 text-base border border-slate-200 dark:border-slate-700"
              >
                Download Resume
                <FiDownload className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-transparent text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-base border border-slate-200 dark:border-slate-700"
              >
                Contact Me
              </a>
            </div>

            {/* Social Icons */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-6">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Connect:</span>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                aria-label="Email"
              >
                <FiMail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Profile Photograph */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2 mb-8 lg:mb-0"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px]">
              <img
                src={profileImg}
                alt="Shailesh Pande"
                loading="lazy"
                className="w-full h-full object-cover rounded-[2.5rem] border border-slate-200 dark:border-slate-700 shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 object-center"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
