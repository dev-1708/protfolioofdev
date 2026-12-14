import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiDownload, FiShield, FiBarChart2, FiTerminal } from 'react-icons/fi';

const certificates = [
  {
    id: 1,
    title: 'Mastercard Cybersecurity Virtual Experience Program',
    issuer: 'Mastercard / Forage',
    category: 'Cybersecurity',
    description:
      "Served as an analyst on Mastercard's Security Awareness Team, identifying phishing threats and designing targeted security training procedures.",
    downloadUrl: 'public/mastercard.pdf',
    icon: <FiShield className="text-2xl text-[#00ff9c]" />,
  },
  {
    id: 2,
    title: 'Deloitte Australia Data Analytics Job Simulation',
    issuer: 'Deloitte / Forage',
    category: 'Data Analytics',
    description:
      'Completed data analysis and forensic technology tasks, building a Tableau dashboard and classifying datasets in Excel for business insights.',
    downloadUrl: '/public/Deloitte Data analysis.pdf',
    icon: <FiBarChart2 className="text-2xl text-[#00d2ff]" />,
  },
  {
    id: 3,
    title: 'Datacom Cybersecurity Job Simulation',
    issuer: 'Datacom / Forage',
    category: 'Cybersecurity',
    description:
      'Investigated a simulated cyberattack, conducted a comprehensive risk assessment, and documented findings to strengthen client security posture.',
    downloadUrl: '/public/datacom.pdf',
    icon: <FiShield className="text-2xl text-[#00ff9c]" />,
  },
  {
    id: 4,
    title: 'Basics of Kali Linux',
    issuer: 'Cybersecurity Training',
    category: 'Kali Linux',
    description:
      'Hands-on foundation in Kali Linux environment, command-line utilities, networking fundamentals, and security assessment workflows.',
    downloadUrl: '/public/public/Basics of Kali Linux.pdf',
    icon: <FiTerminal className="text-2xl text-[#00d2ff]" />,
  },
  {
    id: 5,
    title: 'NCC C Certificate – Grade A',
    issuer: 'National Cadet Corps (NCC)',
    category: 'Leadership',
    description:
      'Achieved Grade A in the NCC C Certificate examination, demonstrating discipline, leadership, teamwork, and organizational commitment.',
    downloadUrl: '/certificates/ncc-c-certificate.pdf',
    icon: <FiAward className="text-2xl text-[#00ff9c]" />,
  },
  {
    id: 6,
    title: 'Deputy Director General (DDG) Commendation',
    issuer: 'National Cadet Corps (NCC)',
    category: 'Honour',
    description:
      'Awarded the DDG Commendation for exemplary performance, leadership, and dedication in NCC activities.',
    downloadUrl: '/certificates/ddg-commendation.pdf',
    icon: <FiAward className="text-2xl text-[#00d2ff]" />,
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: '-100px' }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Certifications & <span className="text-gradient">Credentials</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-[#00d2ff] to-[#00ff9c] mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            viewport={{ once: true }}
            className="glass card-hover p-7 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-slate-900/5 dark:bg-white/5 border border-cyan-500/20">
                  {cert.icon}
                </div>
                <span className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#00ff9c]/10 text-emerald-700 dark:text-[#00ff9c] border border-[#00ff9c]/30">
                  {cert.category}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5 leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs font-mono text-sky-700 dark:text-[#00d2ff] mb-3">
                {cert.issuer}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {cert.description}
              </p>
            </div>

            <a
              href={cert.downloadUrl}
              download
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#00d2ff]/10 hover:bg-[#00ff9c]/20 text-sky-700 dark:text-[#00ff9c] border border-[#00d2ff]/30 hover:border-[#00ff9c]/60 font-mono text-xs font-semibold transition-all"
            >
              <FiDownload /> Download Certificate
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
