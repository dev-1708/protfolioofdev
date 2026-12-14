import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiTerminal, FiGlobe } from 'react-icons/fi';

const skillGroups = [
  {
    category: 'Cybersecurity',
    items: ['Linux', 'Kali Linux', 'Networking', 'Nmap', 'Wireshark', 'Splunk', 'Microsoft Sentinel', 'VirusTotal', 'Log Analysis', 'SOC Operations'],
  },
  {
    category: 'Programming Languages',
    items: ['Java', 'Python', 'C', 'C++', 'JavaScript'],
  },
  {
    category: 'Web & Databases',
    items: ['HTML', 'CSS', 'React.js', 'Node.js', 'MySQL', 'MongoDB'],
  },
  {
    category: 'AI / ML & Blockchain',
    items: ['Machine Learning', 'Deep Learning', 'OpenCV', 'MediaPipe', 'Solidity', 'Polygon', 'IPFS', 'Pinata', 'MetaMask'],
  },
  {
    category: 'Frameworks & Tools',
    items: ['Flask', 'Git', 'GitHub', 'VS Code'],
  },
];

const education = [
  {
    degree: 'B.E. – Information Science and Engineering',
    school: 'MVJ College of Engineering, Bengaluru',
    meta: 'Expected Oct 2027 • CGPA: 8.5',
  },
  {
    degree: 'Pre-University (Science – PCMB)',
    school: 'Sarvodaya, Tumakuru',
    meta: 'Apr 2023 • 74.66%',
  },
  {
    degree: 'SSLC / Class 10 (CBSE)',
    school: 'Kendriya Vidyalaya, Tumakuru',
    meta: 'Apr 2020 • 79.98%',
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          About & <span className="text-gradient">Skills</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-[#00d2ff] to-[#00ff9c] mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Education & Languages */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="glass card-hover p-7 rounded-2xl">
            <div className="flex items-center gap-3 mb-5">
              <FiBookOpen className="text-2xl text-[#00ff9c]" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Education</h3>
            </div>
            <div className="space-y-5">
              {education.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-[#00d2ff]/50 pl-4">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{edu.degree}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{edu.school}</p>
                  <p className="text-xs font-mono text-sky-700 dark:text-[#00ff9c] mt-1">{edu.meta}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass card-hover p-7 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <FiGlobe className="text-2xl text-[#00d2ff]" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Languages</h3>
            </div>
            <p className="font-mono text-sm text-slate-700 dark:text-slate-300">
              English &nbsp;|&nbsp; Kannada &nbsp;|&nbsp; Hindi
            </p>
          </div>
        </motion.div>

        {/* Technical Skills */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="lg:col-span-7 glass card-hover p-7 rounded-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <FiTerminal className="text-2xl text-[#00ff9c]" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Technical Skills</h3>
          </div>
          <div className="space-y-5">
            {skillGroups.map((group, idx) => (
              <div key={idx}>
                <h4 className="text-xs font-mono uppercase tracking-wider text-sky-700 dark:text-[#00d2ff] mb-2.5">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-xs font-mono rounded-lg bg-slate-900/5 dark:bg-white/5 text-slate-800 dark:text-slate-200 border border-slate-300/60 dark:border-cyan-500/25 hover:border-[#00ff9c] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
