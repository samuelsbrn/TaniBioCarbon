import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
      </div>
      
      <div className="container hero-content">
        <motion.div 
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Leaf size={16} className="badge-icon" />
          <span>Biomass Exchange & Carbon Credit Platform</span>
        </motion.div>

        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Masa Depan <span className="text-gradient">Ekonomi Sirkular</span> dan Pertanian Berkelanjutan
        </motion.h1>

        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Mengintegrasikan pengelolaan limbah pertanian secara inovatif. Kami menghubungkan petani, mitra pengolah, dan industri dalam satu ekosistem digital terintegrasi untuk Bumi yang lebih hijau.
        </motion.p>

        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a href="#ecosystem" className="btn btn-primary">
            Jelajahi Ekosistem <ArrowRight size={20} />
          </a>
          <a href="#about" className="btn btn-outline">
            Pelajari Lebih Lanjut
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
