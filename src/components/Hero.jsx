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
          <span className="inline-block py-1 px-3 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-semibold tracking-wider mb-4 border border-brand-primary/20">
            WELCOME TO MY WORLD
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-4">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Gurudev S Hiremath</span>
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
              href="/cv.pdf"
              download
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-brand-primary text-white font-medium hover:bg-blue-600 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-primary/30 w-full sm:w-auto justify-center"
            >
              <FiDownload /> Download CV
            </a>

            {/* Contact Button */}
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-3 rounded-full glass hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-medium transition-all transform hover:-translate-y-1 hover:shadow-lg w-full sm:w-auto justify-center"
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
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-[100px] sm:rounded-[150px] rotate-12 blur-2xl opacity-30 animate-pulse"></div>

          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-[100px] sm:rounded-[150px] overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl">
            <img
              src="https://media.licdn.com/dms/image/v2/D5603AQGICmH5QymU9Q/profile-displayphoto-scale_400_400/B56Zme5HbkG4Ag-/0/1759307399207?e=1777507200&v=beta&t=W8fF8Hnz-xw3pskDQzWxYV0zxaLWkL1JfGQ8Z2D817Y"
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
