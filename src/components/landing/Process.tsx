import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/utils/animations';
import { processSteps } from '@/data/siteData';

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold text-white mb-4">How We Work</motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
            Our proven methodology ensures successful project delivery every time.
          </motion.p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, i) => (
            <motion.div key={i} variants={fadeUp}
              className="relative group">
              <div className="absolute -top-4 -left-4 text-7xl font-bold text-white/5 group-hover:text-blue-500/10 transition-colors">
                {step.num}
              </div>
              <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all">
                <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-500/10 rounded-full mb-4">
                  Step {step.num}
                </span>
                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
              {i < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
