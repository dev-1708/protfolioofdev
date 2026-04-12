import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiStar, FiCode, FiUsers, FiCpu } from 'react-icons/fi';

const achievements = [
  {
    title: 'Hackathon Participation',
    description: 'Attended multiple national level hackathons, building innovative Web3 and AI solutions.',
    icon: <FiCode className="text-3xl text-emerald-400" />
  },
  {
    title: 'Technical Certifications',
    description: 'Have completed various technical certifications from Avialable resources. ',
    icon: <FiAward className="text-3xl text-brand-primary" />
  },
  {
    title: 'Academic Excellence',
    description: 'Consistently maintaining a 8+ CGPA while balancing technical projects and extracurriculars.',
    icon: <FiStar className="text-3xl text-yellow-500" />
  },
  {
    title: 'Leadership Roles',
    description: 'Media Lead at Insscribe Club of MVJCE, managing a community of 100+ students, Completed NCC "C" Certificate with A grades .',
    icon: <FiUsers className="text-3xl text-brand-secondary" />
  },
  {
    title: 'Open Source Projects',
    description: 'Working on my own open source projects, always ready to help others in open source .',
    icon: <FiCpu className="text-3xl text-pink-500" />
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Key <span className="text-brand-primary">Achievements</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              hover: { duration: 0.2 }
            }}
            viewport={{ once: true }}
            className="glass glass-dark p-8 rounded-[2rem] flex flex-col group overflow-hidden relative"
          >
            {/* Hover Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

            <div className="w-16 h-16 rounded-2xl bg-white/10 dark:bg-slate-800 flex items-center justify-center mb-6 shadow-sm border border-white/5 group-hover:scale-110 transition-transform duration-300">
              {achievement.icon}
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              {achievement.title}
            </h3>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
              {achievement.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
