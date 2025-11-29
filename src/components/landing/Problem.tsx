import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineExclamationCircle, HiOutlineClock, HiOutlineTrendingDown } from 'react-icons/hi';
import { fadeUp, staggerContainer } from '@/utils/animations';

const problems = [
  { icon: HiOutlineExclamationCircle, title: 'Legacy Systems', desc: 'Outdated infrastructure holding back innovation and increasing maintenance costs.' },
  { icon: HiOutlineClock, title: 'Slow Time-to-Market', desc: 'Traditional development cycles that cannot keep pace with market demands.' },
  { icon: HiOutlineTrendingDown, title: 'Scaling Challenges', desc: 'Infrastructure that fails to grow with your business needs and user demands.' },
];

const Problem: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16">
          <motion.span variants={fadeUp} className="inline-block px-4 py-1.5 mb-4 text-sm text-blue-400 border border-blue-500/30 rounded-full bg-blue-500/10">
            The Challenge
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold text-white mb-4">
            Problems We Solve
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
            Modern businesses face critical technology challenges that require innovative solutions.
          </motion.p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <motion.div key={i} variants={fadeUp}
              className="p-6 rounded-2xl bg-gradient-to-br from-red-500/10 to-orange-500/5 border border-red-500/20 hover:border-red-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400 mb-4">
                <p.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;
