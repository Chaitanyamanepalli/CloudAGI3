import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineSearch, HiOutlineChartBar, HiOutlineCog, HiOutlineLightningBolt } from 'react-icons/hi';
import { fadeUp, staggerContainer } from '@/utils/animations';

const approaches = [
  { icon: HiOutlineSearch, title: 'Deep Analysis', desc: 'We thoroughly analyze your business requirements and technical landscape.' },
  { icon: HiOutlineChartBar, title: 'Strategic Planning', desc: 'Custom roadmaps designed to maximize ROI and minimize risk.' },
  { icon: HiOutlineCog, title: 'Agile Execution', desc: 'Iterative development with continuous feedback and rapid delivery.' },
  { icon: HiOutlineLightningBolt, title: 'Continuous Support', desc: 'Ongoing optimization and 24/7 support for peak performance.' },
];

const Approach: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16">
          <motion.span variants={fadeUp} className="inline-block px-4 py-1.5 mb-4 text-sm text-green-400 border border-green-500/30 rounded-full bg-green-500/10">
            Our Approach
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold text-white mb-4">
            How We Deliver Results
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
            A proven methodology that ensures successful outcomes for every project.
          </motion.p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {approaches.map((a, i) => (
            <motion.div key={i} variants={fadeUp}
              className="relative p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 hover:border-green-500/40 transition-all group">
              <div className="absolute top-4 right-4 text-4xl font-bold text-white/5 group-hover:text-green-500/10 transition-colors">
                0{i + 1}
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 mb-4">
                <a.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{a.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Approach;
