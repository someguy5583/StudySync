import React from 'react';

function Sidebar({ theme, toggleTheme }) {
  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between transition-colors duration-300">
      <div>
        <h2 className="text-xl font-bold mb-6">Workspace</h2>
        {/* Navigation items go here */}
      </div>

      {/* Toggle Button */}
      <button 
        onClick={toggleTheme} 
        className="mt-auto p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 font-medium cursor-pointer transition-colors duration-200"
      >
        {theme === 'light' ? '🌙 Go Dark' : '☀️ Go Light'}
      </button>
    </aside>
  );
}

export default Sidebar;
