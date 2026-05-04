// import React, { useState, useEffect } from 'react';
// import * as Icons from '../ui/Icons';

// const Navbar = () => {
//   const [isDark, setIsDark] = useState(false);

//   useEffect(() => {
//     const savedTheme = localStorage.getItem('theme');
//     const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

//     if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
//       setIsDark(true);
//       document.documentElement.classList.add('dark');
//     }
//   }, []);

//   const toggleTheme = () => {
//     const newIsDark = !isDark;
//     setIsDark(newIsDark);

//     if (newIsDark) {
//       document.documentElement.classList.add('dark');
//       localStorage.setItem('theme', 'dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//       localStorage.setItem('theme', 'light');
//     }
//   };

//   return (
//     <div className="h-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shadow-sm">
//       {/* Left: Logo and Title */}
//       <div className="flex items-center space-x-4">
//         <div>
//           <h1 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
//             COBOL Analyzer
//           </h1>
//           <p className="text-xs text-slate-500 dark:text-slate-400">
//             Enterprise Code Analysis
//           </p>
//         </div>
//       </div>

//       {/* Right: Actions */}
//       <div className="flex items-center space-x-4">
//         {/* Status Badge */}
//         <div className="hidden md:flex items-center space-x-2 px-4 py-2 bg-green-100 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
//           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//           <span className="text-sm font-medium text-green-700 dark:text-green-400">
//             System Ready
//           </span>
//         </div>

//         {/* Theme Toggle */}
//         <button
//           onClick={toggleTheme}
//           className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-300"
//           title={isDark ? 'Light mode' : 'Dark mode'}
//         >
//           {isDark ? (
//             <Icons.Settings className="w-5 h-5" strokeWidth={1.5} />
//           ) : (
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
//             </svg>
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from 'react';
import * as Icons from '../ui/Icons';

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);

    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="h-16 px-6 md:px-8 flex items-center justify-between 
      backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 
      border-b border-slate-200/50 dark:border-slate-800/50 
      shadow-sm sticky top-0 z-50">

      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="w-9 h-9 flex items-center justify-center rounded-xl 
          bg-gradient-to-tr from-blue-500 to-indigo-500 text-white shadow-md">
          <span className="text-sm font-bold">C</span>
        </div>

        {/* Title */}
        <div className="leading-tight">
          <h1 className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight">
            LegacyAI
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            AI-powered system for understanding, documenting, and modernizing legacy codebases
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-4">

        {/* Status Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 
          rounded-full bg-green-100/70 dark:bg-green-900/30 
          border border-green-200/60 dark:border-green-800/40 backdrop-blur-sm">
          
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          
          <span className="text-xs font-medium text-green-700 dark:text-green-400">
            System Ready
          </span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl 
          bg-slate-100/70 dark:bg-slate-800/70 
          text-slate-600 dark:text-slate-300 
          hover:bg-slate-200 dark:hover:bg-slate-700 
          transition-all duration-300 shadow-sm"
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M20.354 15.354A9 9 0 018.646 3.646 
                9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          )}
        </button>

      </div>
    </div>
  );
};

export default Navbar;