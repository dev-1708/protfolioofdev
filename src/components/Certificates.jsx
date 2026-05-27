import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiAward, FiExternalLink, FiX, FiCalendar,
  FiChevronLeft, FiChevronRight, FiGrid, FiCloud,
} from 'react-icons/fi';
import { SiCoursera, SiUdemy, SiGoogle, SiMeta } from 'react-icons/si';

/* ─── Certificate Data ──────────────────────────────────────────────── */
const certificates = [
  {
    id: 1,
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google / Coursera',
    date: '2024',
    category: 'Cybersecurity',
    description:
      'Completed the 8-course Google Cybersecurity Professional Certificate program covering threat detection, network security, and incident response.',
    credentialUrl: '#',
    gradient: 'from-blue-500 to-cyan-400',
    bg: 'bg-gradient-to-br from-blue-500 to-cyan-400',
    icon: <SiGoogle className="text-3xl" />,
    emoji: '🛡️',
  },
  {
    id: 2,
    title: 'Meta Front-End Developer Certificate',
    issuer: 'Meta / Coursera',
    date: '2024',
    category: 'Web Development',
    description:
      "Mastered React, JavaScript, HTML/CSS, and responsive design principles through Meta's professional certificate program.",
    credentialUrl: '#',
    gradient: 'from-blue-600 to-indigo-500',
    bg: 'bg-gradient-to-br from-blue-600 to-indigo-500',
    icon: <SiMeta className="text-3xl" />,
    emoji: '⚛️',
  },
  {
    id: 3,
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services',
    date: '2024',
    category: 'Cloud Computing',
    description:
      "Gained foundational cloud concepts, core AWS services, security, architecture, and pricing through AWS's official training.",
    credentialUrl: '#',
    gradient: 'from-orange-500 to-amber-400',
    bg: 'bg-gradient-to-br from-orange-500 to-amber-400',
    icon: <FiCloud className="text-3xl" />,
    emoji: '☁️',
  },
  {
    id: 4,
    title: 'The Web Developer Bootcamp',
    issuer: 'Udemy',
    date: '2023',
    category: 'Full Stack',
    description:
      'Full-stack web development bootcamp covering HTML, CSS, JavaScript, Node.js, Express, MongoDB and more.',
    credentialUrl: '#',
    gradient: 'from-purple-500 to-pink-500',
    bg: 'bg-gradient-to-br from-purple-500 to-pink-500',
    icon: <SiUdemy className="text-3xl" />,
    emoji: '🚀',
  },
  {
    id: 5,
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI / Coursera',
    date: '2023',
    category: 'AI / ML',
    description:
      "Completed Andrew Ng's ML Specialization covering supervised learning, unsupervised learning, and reinforcement learning fundamentals.",
    credentialUrl: '#',
    gradient: 'from-emerald-500 to-teal-400',
    bg: 'bg-gradient-to-br from-emerald-500 to-teal-400',
    icon: <SiCoursera className="text-3xl" />,
    emoji: '🤖',
  },
  {
    id: 6,
    title: 'NCC "C" Certificate',
    issuer: 'National Cadet Corps, India',
    date: '2023',
    category: 'Leadership',
    description:
      'Awarded NCC "C" Certificate with A grade, demonstrating leadership, discipline, and national service commitment.',
    credentialUrl: '#',
    gradient: 'from-red-500 to-rose-500',
    bg: 'bg-gradient-to-br from-red-500 to-rose-500',
    icon: <FiAward className="text-3xl" />,
    emoji: '🎖️',
  },
];

/* ─── Category badge colours ────────────────────────────────────────── */
const catStyle = {
  Cybersecurity: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  'Web Development': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Cloud Computing': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  'Full Stack': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'AI / ML': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Leadership: 'bg-red-500/20 text-red-400 border-red-500/30',
};

/* ─── Full-screen Gallery Lightbox ──────────────────────────────────── */
const Gallery = ({ startIndex, onClose }) => {
  const [active, setActive] = useState(startIndex);

  const prev = useCallback(() => setActive((i) => (i - 1 + certificates.length) % certificates.length), []);
  const next = useCallback(() => setActive((i) => (i + 1) % certificates.length), []);

  /* Keyboard navigation */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, onClose]);

  const cert = certificates[active];

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Blurred dark backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />

      {/* ── Header bar ── */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <FiGrid className="text-brand-primary text-xl" />
          <span className="text-white font-semibold text-sm">
            All Certificates &nbsp;
            <span className="text-slate-400">({certificates.length} total)</span>
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          aria-label="Close"
        >
          <FiX className="text-xl" />
        </button>
      </div>

      {/* ── Body ── */}
      <div className="relative z-10 flex flex-1 min-h-0 gap-0">

        {/* LEFT — active cert detail */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 py-6 min-w-0">

          {/* Prev / Next arrows */}
          <div className="flex items-center gap-4 w-full max-w-lg">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-white/10 hover:bg-white/10 text-white transition-all hover:scale-110 flex-shrink-0"
              aria-label="Previous"
            >
              <FiChevronLeft className="text-xl" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.25 }}
                className="flex-1 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 bg-slate-900/80"
              >
                {/* Coloured top band */}
                <div className={`h-2 w-full bg-gradient-to-r ${cert.gradient}`} />

                <div className="p-8">
                  {/* Icon + emoji */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${cert.bg} text-white shadow-lg`}>
                      {cert.icon}
                    </div>
                    <span className="text-4xl select-none">{cert.emoji}</span>
                  </div>

                  {/* Category */}
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${catStyle[cert.category]} inline-block mb-4`}>
                    {cert.category}
                  </span>

                  {/* Title */}
                  <h2 className="text-2xl font-bold text-white mb-1 leading-snug">{cert.title}</h2>
                  <p className={`text-transparent bg-clip-text bg-gradient-to-r ${cert.gradient} font-semibold mb-1`}>
                    {cert.issuer}
                  </p>
                  <p className="flex items-center gap-1.5 text-slate-400 text-sm mb-5">
                    <FiCalendar className="text-xs" /> {cert.date}
                  </p>

                  <p className="text-slate-300 text-sm leading-relaxed mb-8">{cert.description}</p>

                  {/* CTA */}
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r ${cert.gradient} text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg`}
                  >
                    <FiExternalLink /> View Credential
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              onClick={next}
              className="p-3 rounded-full border border-white/10 hover:bg-white/10 text-white transition-all hover:scale-110 flex-shrink-0"
              aria-label="Next"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center gap-2 mt-6">
            {certificates.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? `w-6 h-2 bg-gradient-to-r ${cert.gradient}`
                    : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — thumbnail strip */}
        <div className="w-64 lg:w-72 flex-shrink-0 border-l border-white/10 flex flex-col overflow-y-auto py-4 px-3 gap-3 hidden md:flex">
          <p className="text-xs text-slate-500 uppercase tracking-widest px-2 mb-1">All Certificates</p>
          {certificates.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center gap-3 p-3 rounded-2xl text-left transition-all border ${
                i === active
                  ? 'bg-white/10 border-brand-primary/60 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                  : 'border-transparent hover:bg-white/5'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${c.bg} text-white text-sm shadow`}>
                {c.icon}
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-semibold truncate leading-snug">{c.title}</p>
                <p className="text-slate-400 text-[11px] truncate">{c.issuer}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Mobile bottom strip ── */}
      <div className="relative z-10 md:hidden flex gap-2 overflow-x-auto px-4 py-3 border-t border-white/10 flex-shrink-0">
        {certificates.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setActive(i)}
            className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${c.bg} text-white text-sm shadow transition-all ${
              i === active ? 'ring-2 ring-white scale-110' : 'opacity-60'
            }`}
          >
            {c.icon}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

/* ─── Section ───────────────────────────────────────────────────────── */
const Certificates = () => {
  const [galleryIndex, setGalleryIndex] = useState(null); // null = closed

  const openGallery = (i = 0) => setGalleryIndex(i);
  const closeGallery = () => setGalleryIndex(null);

  /* Lock body scroll when gallery is open */
  useEffect(() => {
    document.body.style.overflow = galleryIndex !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [galleryIndex]);

  return (
    <>
      {/* ── Section ── */}
      <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">

        {/* Decorative blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-brand-secondary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <FiAward className="text-brand-primary text-3xl" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
              My <span className="text-brand-primary">Certificates</span>
            </h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm mb-4">
            Continuous learning is at the core of my journey — click any certificate to browse them all.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto rounded-full" />
        </motion.div>

        {/* ── Preview grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              viewport={{ once: true }}
              onClick={() => openGallery(i)}
              className="glass glass-dark rounded-[2rem] p-6 flex flex-col gap-4 cursor-pointer group relative overflow-hidden select-none"
            >
              {/* Coloured top edge */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.gradient} rounded-t-[2rem]`} />

              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 rounded-[2rem]" />

              {/* Header */}
              <div className="flex items-start justify-between pt-2">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${cert.bg} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {React.cloneElement(cert.icon, { className: 'text-xl' })}
                </div>
                <span className="text-2xl select-none">{cert.emoji}</span>
              </div>

              {/* Category tag */}
              <span className={`self-start text-xs font-semibold px-3 py-1 rounded-full border ${catStyle[cert.category]}`}>
                {cert.category}
              </span>

              {/* Title */}
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-1 group-hover:text-brand-primary transition-colors">
                  {cert.title}
                </h3>
                <p className={`text-xs font-semibold text-transparent bg-clip-text bg-gradient-to-r ${cert.gradient}`}>
                  {cert.issuer}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/10">
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
                  <FiCalendar className="text-xs" /> {cert.date}
                </span>
                <span className="flex items-center gap-1 text-brand-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Open Gallery <FiExternalLink className="text-xs" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── View All button ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <button
            onClick={() => openGallery(0)}
            className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-sm text-white overflow-hidden shadow-xl hover:shadow-brand-primary/30 transition-all duration-300 hover:scale-105"
          >
            {/* Button gradient bg */}
            <span className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-secondary opacity-100 group-hover:opacity-90 transition-opacity" />
            <FiGrid className="relative text-lg" />
            <span className="relative">View All {certificates.length} Certificates in Gallery</span>
            <FiChevronRight className="relative text-lg group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </section>

      {/* ── Gallery Lightbox ── */}
      <AnimatePresence>
        {galleryIndex !== null && (
          <Gallery startIndex={galleryIndex} onClose={closeGallery} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Certificates;
