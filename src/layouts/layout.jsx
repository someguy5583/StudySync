import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/sidebar.jsx';

function Layout({ theme, toggleTheme }) {
  return (
    /* bg-slate-50 on light mode -> bg-slate-900 on dark mode */
    <div className="flex h-screen w-full bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Sidebar theme={theme} toggleTheme={toggleTheme} />
      
      <div className="flex-1 h-full overflow-y-auto">
        <main className="p-10 w-full max-w-7xl mx-auto">
          <Outlet /> 
        </main>
      </div>
    </div>
  );
}

export default Layout;
