import React from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';
import { fadeUp, staggerContainer } from '@/utils/animations';

const Footer: React.FC = () => {
  const links = {
    company: ['About Us', 'Careers', 'Blog', 'Press'],
    services: ['AI Integration', 'Cloud Architecture', 'Custom Development', 'Consulting'],
    resources: ['Documentation', 'Case Studies', 'Whitepapers', 'API Reference'],
  };

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600" />
              <span className="text-white font-bold text-xl">CloudAGI</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 max-w-xs">
              Building intelligent cloud solutions for the next generation of digital innovation.
            </p>
            <div className="flex gap-4">
              {[FaTwitter, FaLinkedin, FaGithub].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>
          {Object.entries(links).map(([title, items]) => (
            <motion.div key={title} variants={fadeUp}>
              <h4 className="text-white font-semibold mb-4 capitalize">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2025 CloudAGI. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-gray-500 text-sm hover:text-white transition-colors">{item}</a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
