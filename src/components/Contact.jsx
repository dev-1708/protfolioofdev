import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone } from 'react-icons/fi';
import { FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa';

const Contact = () => {

  const socialLinks = [
    { icon: <FiMail />, href: "mailto:gurudevhiremath17@gmail.com", label: "Email" },
    { icon: <FaLinkedinIn />, href: "https://www.linkedin.com/in/dev1708/", label: "LinkedIn" },
    { icon: <FaGithub />, href: "https://github.com/dev-1708", label: "GitHub" },
    { icon: <FaInstagram />, href: "https://www.instagram.com/dev_.1.7?igsh=MWFmZWJpdjFucDl2cA==", label: "Instagram" },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Get In <span className="text-brand-primary">Touch</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto rounded-full"></div>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="glass p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Let's Connect</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              I'm currently looking for new opportunities, and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-3 mb-8">
              <a
                href="mailto:gurudevhiremath17@gmail.com"
                className="flex items-center gap-3 text-slate-700 dark:text-slate-300 hover:text-brand-primary dark:hover:text-brand-primary transition-colors"
              >
                <span className="w-10 h-10 flex items-center justify-center rounded-full glass text-brand-primary">
                  <FiMail />
                </span>
                <span className="font-medium break-all">gurudevhiremath17@gmail.com</span>
              </a>
              <a
                href="tel:+916361130986"
                className="flex items-center gap-3 text-slate-700 dark:text-slate-300 hover:text-brand-primary dark:hover:text-brand-primary transition-colors"
              >
                <span className="w-10 h-10 flex items-center justify-center rounded-full glass text-brand-primary">
                  <FiPhone />
                </span>
                <span className="font-medium">+91 6361130986</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  whileHover={{ scale: 1.1, translateY: -4 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 flex items-center justify-center rounded-full glass hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all text-xl text-slate-700 dark:text-slate-300 shadow-md"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
