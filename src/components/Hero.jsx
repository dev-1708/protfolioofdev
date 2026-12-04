import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiMail } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between w-full gap-12">

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-brand-primary/10 text-brand-primary text-xs sm:text-sm font-semibold tracking-widest uppercase mb-5 border border-brand-primary/25 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
            WELCOME TO MY WORLD
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight mb-4">
            Hi, I'm <span className="text-gradient">Gurudev S Hiremath</span>
          </h1>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-slate-300 mb-6">
            Information Science <br className="hidden lg:block" /> Engineering Student
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0">
            I’m an undergraduate student passionate about technology, working as a full stack developer. I’m also interested in cybersecurity and enjoy learning how systems work and how to secure them. Alongside tech, I do video editing and love creating engaging content. I’m a fast learner who’s always looking to grow and take on new challenges.

          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            {/* Download CV Button */}
            <a
              href="/GURUDEV S HIREMATH - RESUME.pdf"
              download
              className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold shadow-lg shadow-brand-primary/25 hover:shadow-xl hover:shadow-brand-primary/40 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto justify-center"
            >
              <FiDownload /> Download CV
            </a>

            {/* Contact Button */}
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-3.5 rounded-full glass hover:border-brand-primary/40 text-slate-800 dark:text-white font-semibold transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto justify-center"
            >
              <FiMail /> Contact Me
            </a>
          </div>
        </motion.div>

        {/* Profile Image / Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex-1 flex justify-center lg:justify-end relative"
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent rounded-[100px] sm:rounded-[150px] rotate-12 blur-3xl opacity-35 animate-pulse"></div>

          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-[100px] sm:rounded-[150px] overflow-hidden border-4 border-white/80 dark:border-slate-800/90 shadow-2xl ring-1 ring-brand-primary/20 animate-float">
            <img
              src="/devpp.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
