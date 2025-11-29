import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineLightningBolt, HiOutlineCloud, HiOutlineCode, HiOutlineDatabase, HiOutlineShieldCheck, HiOutlineCube } from 'react-icons/hi';
import { fadeUp, staggerContainer, cardHover } from '@/utils/animations';
import { services } from '@/data/siteData';

const iconMap: Record<string, React.ReactNode> = {
  brain: <HiOutlineLightningBolt className="w-6 h-6" />,
  cloud: <HiOutlineCloud className="w-6 h-6" />,
  code: <HiOutlineCode className="w-6 h-6" />,
  database: <HiOutlineDatabase className="w-6 h-6" />,
  shield: <HiOutlineShieldCheck className="w-6 h-6" />,
  cube: <HiOutlineCube className="w-6 h-6" />,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold text-white mb-4">Our Expertise</motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
            We deliver comprehensive digital solutions to help you stay ahead in a rapidly evolving technological landscape.
          </motion.p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div key={i} variants={fadeUp} initial="rest" whileHover="hover" animate="rest"
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300 cursor-pointer">
              <motion.div variants={cardHover}>
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-400 mb-4 group-hover:bg-blue-600/30 transition-colors">
                  {iconMap[service.icon]}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
