import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiShield, FiLayers } from 'react-icons/fi';

const projects = [
  {
    title: 'SmartSched – AI-Based Academic Timetable Generator',
    icon: <FiCpu className="text-2xl text-[#00ff9c]" />,
    tech: ['Python', 'CSP', 'Backtracking', 'MRV', 'Forward Checking', 'Hill Climbing'],
    points: [
      'Developed backend functionality for an AI-based academic timetable generation system.',
      'Implemented CSP-based timetable generation using backtracking and the Minimum Remaining Values (MRV) heuristic.',
      'Applied forward checking and hill-climbing techniques to improve timetable generation and optimization.',
      'Performed testing and debugging; contributed to project documentation and team coordination.',
    ],
  },
  {
    title: 'Indian Sign Language / Hand Sign Detection',
    icon: <FiCode className="text-2xl text-[#00d2ff]" />,
    tech: ['Python', 'Flask', 'OpenCV', 'MediaPipe', 'pyttsx3'],
    points: [
      'Developed a hand-sign detection application using computer-vision technologies.',
      'Implemented sign-to-text conversion and used OpenCV and MediaPipe for hand detection and gesture processing.',
      'Integrated Flask for application functionality and pyttsx3 for text-to-speech capabilities.',
    ],
  },
  {
    title: 'Blockchain-Based Certificate Verification',
    icon: <FiShield className="text-2xl text-[#00ff9c]" />,
    tech: ['Solidity', 'Polygon', 'IPFS', 'Pinata', 'MetaMask'],
    points: [
      'Contributed to a blockchain-based certificate verification application, developing frontend components and integrating APIs.',
      'Worked with Polygon and Solidity-based smart contracts; used IPFS and Pinata for decentralized certificate storage and MetaMask for wallet integration.',
    ],
  },
  {
    title: 'Crop Advisory System',
    icon: <FiLayers className="text-2xl text-[#00d2ff]" />,
    tech: ['Java', 'HTML', 'CSS', 'JavaScript', 'React.js'],
    points: [
      'Developed backend functionality for a crop advisory application and contributed to database integration, API integration, and application functionality.',
    ],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-[#00d2ff] to-[#00ff9c] mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            viewport={{ once: true }}
            className="glass card-hover p-7 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-slate-900/5 dark:bg-white/5 border border-cyan-500/20">
                  {project.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  {project.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#00d2ff]/10 text-sky-700 dark:text-[#00d2ff] border border-[#00d2ff]/25"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                {project.points.map((pt, i) => (
                  <li key={i} className="leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
