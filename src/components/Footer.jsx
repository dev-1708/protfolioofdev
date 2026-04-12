import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full py-8 mt-12 border-t border-slate-200 dark:border-slate-800 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="text-slate-600 dark:text-slate-400 text-sm font-medium">
          &copy; {currentYear} DevPortfolio. All rights reserved.
        </div>
        
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm font-medium">
          Crafted with <FaHeart className="text-pink-500 animate-pulse" /> using React & Tailwind SVG
        </div>

      </div>
    </footer>
  );
};

export default Footer;
