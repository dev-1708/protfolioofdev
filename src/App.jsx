import React, { useState, useEffect } from 'react';
import Home from './pages/Home';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Check local storage or system preference
    const isDark = localStorage.theme === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTargetTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  };

  return (
    <div className="min-h-screen relative selection:bg-brand-primary/30 selection:text-brand-primary">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1] bg-slate-50 dark:bg-dark-bg transition-colors duration-500">
        <div className="absolute top-0 left-[-10%] w-96 h-96 bg-brand-primary rounded-full mix-blend-multiply filter blur-[128px] opacity-20 dark:opacity-10 animate-blob"></div>
        <div className="absolute top-0 right-[-10%] w-96 h-96 bg-brand-secondary rounded-full mix-blend-multiply filter blur-[128px] opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 dark:opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <Home darkMode={darkMode} toggleTheme={toggleTargetTheme} />
    </div>
  );
}

export default App;
