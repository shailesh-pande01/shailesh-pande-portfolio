import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { contact } = portfolioData;

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
            © 2026 Shailesh Pande. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
            Built with React & Tailwind CSS
          </p>
        </div>

        <div className="flex items-center space-x-6">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
            aria-label="GitHub"
          >
            <FiGithub className="w-5 h-5" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
            aria-label="Email"
          >
            <FiMail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
