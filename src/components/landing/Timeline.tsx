import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/utils/animations';

const timelineSteps = [
  { title: 'Initial Consultation', desc: 'Free discovery call to understand your needs and goals.', duration: 'Week 1' },
  { title: 'Proposal & Planning', desc: 'Detailed project scope, timeline, and resource allocation.', duration: 'Week 2' },
  { title: 'Design & Architecture', desc: 'System design, UI/UX mockups, and technical specifications.', duration: 'Week 3-4' },
  { title: 'Development Sprint', desc: 'Agile development with weekly demos and feedback loops.', duration: 'Week 5-10' },
  { title: 'Launch & Support', desc: 'Deployment, training, and ongoing maintenance support.', duration: 'Week 11+' },
];

const Timeline: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold text-white mb-4">Project Timeline</motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
            A transparent roadmap from concept to launch.
          </motion.p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500" />
          {timelineSteps.map((step, i) => (
            <motion.div key={i} variants={fadeUp}
              className={`relative flex items-center gap-6 mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} hidden md:block`} />
              <div className="absolute left-4 md:left-1/2 w-4 h-4 -ml-2 rounded-full bg-blue-500 border-4 border-gray-950 z-10" />
              <div className="flex-1 ml-12 md:ml-0">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all">
                  <span className="inline-block px-3 py-1 text-xs font-medium text-blue-400 bg-blue-500/10 rounded-full mb-2">
                    {step.duration}
                  </span>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
