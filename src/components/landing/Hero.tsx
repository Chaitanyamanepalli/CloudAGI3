import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, buttonHover } from '@/utils/animations';
import ParticleBackground from './ParticleBackground';

const Hero: React.FC = () => {
  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <ParticleBackground />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />
      </div>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        <motion.div variants={fadeUp}
          className="inline-block px-4 py-1.5 mb-6 text-sm text-gray-400 border border-white/10 rounded-full bg-white/5">
          The Future of Digital Innovation
        </motion.div>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Intelligent</span>
          <br />Cloud Solutions
        </motion.h1>
        <motion.p variants={fadeUp} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Transform your business with cutting-edge AI integration, scalable cloud architecture, and premium software development.
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button variants={buttonHover} initial="rest" whileHover="hover" whileTap="tap"
            onClick={() => scrollTo('#contact')}
            className="px-8 py-3.5 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors">
            Start Project
          </motion.button>
          <motion.button variants={buttonHover} initial="rest" whileHover="hover" whileTap="tap"
            onClick={() => scrollTo('#services')}
            className="px-8 py-3.5 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-colors">
            View Work
          </motion.button>
        </motion.div>
        <motion.div variants={fadeUp} className="mt-16 flex flex-wrap justify-center gap-8 opacity-50">
          {['Google', 'Microsoft', 'Amazon', 'Meta'].map((brand) => (
            <span key={brand} className="text-gray-500 text-sm font-medium">{brand}</span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
