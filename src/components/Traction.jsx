import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Scale, TrendingUp, Award } from 'lucide-react';
import './Traction.css';

const Traction = () => {
  const stats = [
    { icon: <Users size={28} />, value: "47", label: "Petani Aktif" },
    { icon: <Building size={28} />, value: "3", label: "Mitra Pengolah" },
    { icon: <Scale size={28} />, value: "3.8 Ton", label: "Biomassa Terfasilitasi" },
    { icon: <TrendingUp size={28} />, value: "Rp 5.5 Juta", label: "Nilai Transaksi (183% dari target)" },
    { icon: <Award size={28} />, value: "1", label: "LOI Kerja Sama (Samosir)" }
  ];

  return (
    <section id="traction" className="section-padding traction-section">
      <div className="container">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="traction-badge mb-4">
            Oktober 2025 – Maret 2026
          </div>
          <h2 className="section-title">Traksi & <span className="text-gradient">Pencapaian</span></h2>
          <p className="section-subtitle">Pertumbuhan kami selama enam bulan masa operasional yang menvalidasi potensi pasar dan dampak ekologis nyata.</p>
        </motion.div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="stat-icon-wrapper">
                {stat.icon}
              </div>
              <h3 className="stat-value text-gradient">{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="traction-cta text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="mb-6">Kami berada pada tahapan bertumbuh dan siap untuk memperluas jangkauan ke penjuru Indonesia.</p>
          <a href="mailto:contact@tanibiocarbon.com" className="btn btn-primary">
            Jadilah Bagian dari Pertumbuhan Kami
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Traction;
