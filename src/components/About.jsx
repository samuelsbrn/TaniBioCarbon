import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BookOpen, Target } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section-padding about-section">
      <div className="container">
        <motion.div 
          className="about-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Latar Belakang <span className="text-gradient">Kami</span></h2>
          <p className="section-subtitle">Akar yang kuat untuk pertumbuhan masa depan Green Technology.</p>
        </motion.div>

        <div className="about-grid">
          <motion.div 
            className="card about-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="card-icon-wrapper">
              <BookOpen className="card-icon" />
            </div>
            <h3>Institut Teknologi Del</h3>
            <p>Berawal dari visi inovasi di Institut Teknologi Del, platform ini dirancang dengan pendekatan teknologi terkini untuk memecahkan masalah nyata di sektor pertanian dan energi.</p>
          </motion.div>

          <motion.div 
            className="card about-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="card-icon-wrapper">
              <MapPin className="card-icon" />
            </div>
            <h3>Kabupaten Toba</h3>
            <p>Beroperasi langsung dari Kabupaten Toba, Sumatera Utara, kami memberdayakan komunitas lokal, memaksimalkan potensi limbah pertanian daerah untuk nilai tambah ekonomi.</p>
          </motion.div>

          <motion.div 
            className="card about-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="card-icon-wrapper">
              <Target className="card-icon" />
            </div>
            <h3>Visi Green Tech</h3>
            <p>Mengincar pasar Green Technology dan energi terbarukan. Mengurangi jejak karbon dunia dengan memfasilitasi sertifikasi kredit karbon bagi pelaku ekonomi sirkular.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
