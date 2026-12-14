import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiShield, FiBarChart2, FiUsers } from 'react-icons/fi';

const experiences = [
  {
    title: 'Mastercard Cybersecurity Virtual Experience Program',
    icon: <FiShield className="text-xl text-[#00ff9c]" />,
    points: [
      "Completed a job simulation serving as an analyst on Mastercard's Security Awareness Team.",
      'Helped identify and report security threats such as phishing.',
      'Analyzed business areas needing stronger security training and implemented training courses and procedures.',
    ],
  },
  {
    title: 'Deloitte Australia Data Analytics Job Simulation',
    icon: <FiBarChart2 className="text-xl text-[#00d2ff]" />,
    points: [
      'Completed a Deloitte job simulation involving data analysis and forensic technology.',
      'Created a data dashboard using Tableau and used Excel to classify data and draw business conclusions.',
    ],
  },
  {
    title: 'Datacom Cybersecurity Job Simulation',
    icon: <FiBriefcase className="text-xl text-[#00ff9c]" />,
    points: [
      "Completed a simulation focused on how Datacom's cybersecurity team protects its clients.",
      'Investigated a cyberattack and produced a comprehensive report documenting findings and recommendations.',
      'Conducted a comprehensive risk assessment to improve client cybersecurity posture.',
    ],
  },
  {
    title: 'Media Lead / Social Media Team Lead | Inscribe Club, MVJCE',
    icon: <FiUsers className="text-xl text-[#00d2ff]" />,
    points: [
      'Coordinated content creation across design, copy, and marketing teams to support campaign execution.',
      'Monitored platform analytics and refined posting strategies to improve audience engagement.',
      'Supported social media workflows, content scheduling, and approval processes.',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Experience & <span className="text-gradient">Leadership</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-[#00d2ff] to-[#00ff9c] mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            viewport={{ once: true }}
            className="glass card-hover p-7 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-slate-900/5 dark:bg-white/5 border border-emerald-400/25">
                {exp.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                {exp.title}
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {exp.points.map((pt, i) => (
                <li key={i} className="leading-relaxed">
                  {pt}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
