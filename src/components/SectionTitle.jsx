import React from 'react';

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-12 text-left">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
          {subtitle}
        </p>
      )}
      <div className="mt-4 w-16 h-1 bg-blue-600 dark:bg-blue-500 rounded-full"></div>
    </div>
  );
}
