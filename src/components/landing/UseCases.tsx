import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { fadeUp, staggerContainer } from '@/utils/animations';

const useCases = [
  { title: 'FinTech Platform', industry: 'Finance', desc: 'Built a scalable trading platform handling 1M+ transactions daily with 99.99% uptime.', metric: '40% Cost Reduction' },
  { title: 'Healthcare AI', industry: 'Healthcare', desc: 'Developed AI-powered diagnostics system improving patient outcomes by 35%.', metric: '35% Better Outcomes' },
  { title: 'E-Commerce Scale', industry: 'Retail', desc: 'Migrated legacy systems to cloud, enabling 10x traffic handling during peak seasons.', metric: '10x Scalability' },
  { title: 'IoT Analytics', industry: 'Manufacturing', desc: 'Real-time analytics platform processing data from 50,000+ sensors globally.', metric: '50K+ Sensors' },
];

const UseCases: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % useCases.length);
  const prev = () => setCurrent((c) => (c - 1 + useCases.length) % useCases.length);

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold text-white mb-4">Use Cases</motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
            Real-world solutions delivering measurable business impact.
          </motion.p>
        </motion.div>
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((uc, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                  i === current ? 'bg-blue-600/20 border-blue-500/50' : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
                onClick={() => setCurrent(i)}>
                <span className="inline-block px-3 py-1 text-xs font-medium text-blue-400 bg-blue-500/10 rounded-full mb-4">
                  {uc.industry}
                </span>
                <h3 className="text-lg font-semibold text-white mb-2">{uc.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{uc.desc}</p>
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  {uc.metric}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <HiChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <HiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
