import React from 'react';

function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Good morning, John Doe</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Here is your learning overview for today.</p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-3">
        <div className="p-6 bg-card-bg dark:bg-card-bg-dark border border-slate-200 dark:border-slate-700 rounded-xl transition-colors duration-300">
          <h3 className="text-sm font-medium text-text-muted dark:text-text-muted-dark">⏱️ Study Time</h3>
          <p className="text-2xl font-bold mt-2 text-brand-primary dark:text-brand-primary-dark">4.5 hrs</p>
        </div>

        <div className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors duration-300">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">⏱️ Study Time</h3>
          <p className="text-2xl font-bold mt-2 text-indigo-600 dark:text-indigo-400">4.5 hrs</p>
        </div>

        <div className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors duration-300">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">🎯 Focus Score</h3>
          <p className="text-2xl font-bold mt-2">92%</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
