import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Factory, Search, CheckCircle, FileText } from 'lucide-react';
import './Forms.css';

const BeliBiomassa = () => {
  const [rfqSent, setRfqSent] = useState(false);

  const productList = [
    {
      id: 1,
      nama: "Pellet Kayu (Wood Pellet) Super",
      kalori: "4,600 - 4,800 kcal/kg",
      kadarAir: "< 10%",
      abu: "< 1.5%",
      stok: "Tersedia (>50 Ton)"
    },
    {
      id: 2,
      nama: "Briket Sekam Padi Premium",
      kalori: "3,800 - 4,000 kcal/kg",
      kadarAir: "< 12%",
      abu: "< 15%",
      stok: "Pre-order (1 Minggu)"
    },
    {
      id: 3,
      nama: "Briket Cangkang Kopi",
      kalori: "4,200 - 4,500 kcal/kg",
      kadarAir: "< 11%",
      abu: "< 5%",
      stok: "Terbatas (<10 Ton)"
    }
  ];

  const handleRFQ = (e) => {
    e.preventDefault();
    setRfqSent(true);
    setTimeout(() => {
      setRfqSent(false); // Reset for visual feedback loop
    }, 4000);
  };

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="card-icon-wrapper" style={{ margin: '0 auto 1.5rem' }}>
              <Factory size={28} className="card-icon" />
            </div>
            <h1 className="page-title">Sourcing <span className="text-gradient">Biomassa</span></h1>
            <p className="page-subtitle">Transisi ke Bioenergi dengan rangkaian produk biomassa standar industri tinggi dari mitra terpercaya kami.</p>
          </motion.div>
        </div>
      </header>

      <section className="section-padding" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="catalog-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {productList.map((product, index) => (
              <motion.div 
                key={product.id}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{ padding: '2rem' }}
              >
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>{product.nama}</h3>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Nilai Kalori</span>
                    <strong>{product.kalori}</strong>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Kadar Air (Moisture)</span>
                    <strong>{product.kadarAir}</strong>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Kadar Abu (Ash)</span>
                    <strong>{product.abu}</strong>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Status Ketersediaan</span>
                    <strong style={{ color: product.stok.includes('Tersedia') ? 'var(--primary-color)' : 'var(--secondary-color)' }}>
                      {product.stok}
                    </strong>
                  </li>
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ paddingTop: 0 }}>
        <div className="container">
          <motion.div 
            className="form-container"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{ marginBottom: '1rem', textAlign: 'center' }}>Request For Quotation (RFQ)</h2>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem' }}>Ajukan permintaan penawaran harga khusus (grosir) untuk kebutuhan industri Anda.</p>
            
            {rfqSent ? (
              <motion.div 
                className="form-result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle size={48} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem' }} />
                <h4 style={{ color: '#fff' }}>Permintaan Berhasil Terkirim</h4>
                <p style={{ color: 'var(--text-muted)' }}>Tim komersial TaniBioCarbon akan segera menghubungi Anda melalui email dengan penawaran resmi.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleRFQ}>
                <div className="form-group">
                  <label className="form-label">Nama Perusahaan</label>
                  <input type="text" className="form-control" required placeholder="PT. Contoh Industri" />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Email PIC</label>
                    <input type="email" className="form-control" required placeholder="purchasing@industri.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Volume Kebutuhan (Ton/Bulan)</label>
                    <input type="number" className="form-control" required placeholder="100" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Pilih Produk</label>
                  <select className="form-control" required>
                    <option value="">-- Silakan Pilih --</option>
                    {productList.map(p => <option key={p.id} value={p.nama}>{p.nama}</option>)}
                    <option value="Mix">Kebutuhan Campuran / Custom</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  <FileText size={18} /> Ajukan RFQ Sekarang
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BeliBiomassa;
