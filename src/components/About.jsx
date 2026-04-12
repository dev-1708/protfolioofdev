import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaHtml5, FaCss3Alt, FaPython, FaNodeJs, FaLink } from 'react-icons/fa';
import { IoLogoJavascript } from 'react-icons/io5';
import { SiScikitlearn, SiTailwindcss, SiDavinciresolve } from 'react-icons/si';

const skills = [
  { name: 'React', icon: <FaReact className="text-[#61DAFB]" /> },
  { name: 'JavaScript', icon: <IoLogoJavascript className="text-[#F7DF1E]" /> },
  { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" /> },
  { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" /> },
  { name: 'Tailwind', icon: <SiTailwindcss className="text-[#06B6D4]" /> },
  { name: 'Python', icon: <FaPython className="text-[#3776AB]" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" /> },
  { name: 'Blockchain', icon: <FaLink className="text-[#121D33] dark:text-white" /> },
  { name: 'DaVinci Resolve', icon: <SiDavinciresolve className="text-[#057DFF]" /> },
];

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          About <span className="text-brand-primary">Me</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Personal Info & Education */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="glass p-8 rounded-2xl relative overflow-hidden group hover:border-brand-primary/50 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 shadow-sm">Who am I?</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              I’m an undergraduate student and full stack developer with a strong interest in building efficient and user-friendly applications. I’m also an aspiring cybersecurity enthusiast, curious about how systems work and how to secure them. Alongside my technical skills, I enjoy video editing and creating engaging content. I’m a fast learner who constantly looks for opportunities to grow and take on new challenges. I have also earned an NCC C Certificate with A grade, reflecting my discipline, leadership, and commitment.

            </p>
          </div>

          <div className="glass p-8 rounded-2xl relative overflow-hidden group hover:border-brand-secondary/50 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 shadow-sm">Education</h3>
            <div className="space-y-4">
              <div className="border-l-2 border-brand-primary pl-4">
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">B.E in Information Science</h4>
                <p className="text-sm text-brand-primary mb-1">2023 - 2027</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm">MVJ College of Engineering, focusing on Cyber Security, Artificial Intelligence, Full Stack Development, Software Engineering, Video Editing  .</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Technical Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                whileHover={{ y: -5, scale: 1.05 }}
                className="glass p-4 rounded-xl flex flex-col items-center justify-center gap-3 hover:border-brand-primary/50 transition-colors cursor-pointer"
              >
                <div className="text-4xl">
                  {skill.icon}
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-300 text-sm text-center">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
