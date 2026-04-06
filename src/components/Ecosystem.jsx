import React from 'react';
import { motion } from 'framer-motion';
import { Tractor, Factory, Zap, ArrowRight, Activity } from 'lucide-react';
import './Ecosystem.css';

const Ecosystem = () => {
  return (
    <section id="ecosystem" className="section-padding ecosystem-section">
      <div className="container">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title text-gradient">Ekosistem TaniBioCarbon</h2>
          <p className="section-subtitle">Tiga pilar utama yang saling terhubung dalam menciptakan sirkularitas ekonomi limbah pertanian.</p>
        </motion.div>

        <div className="eco-container">
          <motion.div 
            className="eco-node"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="eco-icon">
              <Tractor size={32} />
            </div>
            <h3>Petani</h3>
            <p>Penghasil limbah biomassa. Mensuplai sisa pertanian yang awalnya dibakar atau dibuang, kini memiliki nilai jual.</p>
          </motion.div>

          <motion.div 
            className="eco-path"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Activity className="path-icon text-muted" />
            <div className="path-line"></div>
            <ArrowRight className="path-arrow" />
          </motion.div>

          <motion.div 
            className="eco-node active"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="eco-icon primary text-white">
              <Factory size={32} />
            </div>
            <h3>Mitra Pengolah</h3>
            <p>Fasilitas pemrosesan yang mengubah limbah mentah menjadi pellet atau briket biomassa berkualitas tinggi.</p>
          </motion.div>

          <motion.div 
            className="eco-path"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <Activity className="path-icon text-muted" />
            <div className="path-line"></div>
            <ArrowRight className="path-arrow" />
          </motion.div>

          <motion.div 
            className="eco-node"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="eco-icon secondary">
              <Zap size={32} />
            </div>
            <h3>Industri</h3>
            <p>Pengguna akhir bioenergi yang beralih dari energi fosil konvensional menuju sumber energi yang ramah lingkungan.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
