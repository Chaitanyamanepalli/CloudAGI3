import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/utils/animations';
import { techStack } from '@/data/siteData';

const TechStack: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold text-white mb-4">Technology Stack</motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
            We leverage industry-leading technologies to build robust, scalable solutions.
          </motion.p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {techStack.map((tech, i) => (
            <motion.div key={i} variants={fadeUp}
              whileHover={{ scale: 1.05, borderColor: 'rgba(59, 130, 246, 0.5)' }}
              className="p-4 rounded-xl bg-white/5 border border-white/10 text-center cursor-pointer transition-all">
              <span className="text-gray-300 font-medium text-sm">{tech}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
