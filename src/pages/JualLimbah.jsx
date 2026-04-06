import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tractor, MapPin, Calculator, Send, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import './Forms.css';

const JualLimbah = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [formData, setFormData] = useState({
        jenisLimbah: 'Sekam Padi',
        beratTon: '',
        lokasi: ''
    });

    const [estimasi, setEstimasi] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
        });
    }, []);

    const hargaPerTon = {
        'Sekam Padi': 500000,
        'Tongkol Jagung': 600000,
        'Cangkang Kopi': 750000,
        'Tandan Kosong Kelapa Sawit': 450000
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const calculateEstimasi = (e) => {
        e.preventDefault();
        if (formData.beratTon && !isNaN(formData.beratTon)) {
            const total = parseFloat(formData.beratTon) * hargaPerTon[formData.jenisLimbah];
            setEstimasi(total);
        }
    };

    const handleSubmit = async () => {
        if (!user) {
            alert('Silakan login terlebih dahulu untuk menjual limbah.');
            navigate('/login');
            return;
        }

        setSubmitting(true);
        try {
            const { error } = await supabase.from('transactions').insert([
                {
                    farmer_id: user.id,
                    type: formData.jenisLimbah,
                    weight_tons: parseFloat(formData.beratTon),
                    status: 'pending'
                }
            ]);

            if (error) throw error;
            setSuccess(true);
            setEstimasi(null);
            setFormData({ jenisLimbah: 'Sekam Padi', beratTon: '', lokasi: '' });
        } catch (error) {
            console.error('Error submitting transaction:', error.message);
            alert('Gagal mengirim transaksi. Pastikan tabel "transactions" sudah dibuat di Supabase.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="page-wrapper">
            <header className="page-header">
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="card-icon-wrapper" style={{ margin: '0 auto 1.5rem' }}>
                            <Tractor size={28} className="card-icon" />
                        </div>
                        <h1 className="page-title">Portal <span className="text-gradient">Petani</span></h1>
                        <p className="page-subtitle">Terintegrasi secara Real-time dengan jaringan pengolah biomassa Toba.</p>
                    </motion.div>
                </div>
            </header>

            <section className="section-padding">
                <div className="container">
                    {!user && (
                        <div style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', border: '1px solid var(--secondary-color)', borderRadius: 'var(--radius-sm)', textAlign: 'center', color: 'var(--secondary-color)' }}>
                            <AlertCircle size={20} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} />
                            <span>Anda belum masuk. Silakan <Link to="/login" style={{ textDecoration: 'underline', fontWeight: 'bold' }}>Login</Link> untuk menyimpan data penjualan Anda.</span>
                        </div>
                    )}

                    <motion.div className="form-container" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                        {success ? (
                            <div className="text-center" style={{ padding: '2rem' }}>
                                <div style={{ width: '64px', height: '64px', background: 'var(--primary-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', margin: '0 auto 1.5rem', color: '#000' }}>
                                    <Send size={32} />
                                </div>
                                <h3>Data Terkirim ke Gudang!</h3>
                                <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Tim lapangan kami akan memverifikasi lokasi penjemputan dalam 1x24 jam.</p>
                                <button onClick={() => setSuccess(false)} className="btn btn-outline" style={{ marginTop: '2rem' }}>Kirim Lagi</button>
                            </div>
                        ) : (
                            <>
                                <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Formulir Penjualan Limbah</h2>
                                <form onSubmit={calculateEstimasi}>
                                    <div className="form-group">
                                        <label className="form-label">Jenis Limbah Pertanian</label>
                                        <select className="form-control" name="jenisLimbah" value={formData.jenisLimbah} onChange={handleChange}>
                                            {Object.keys(hargaPerTon).map(jenis => (
                                                <option key={jenis} value={jenis}>{jenis}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Estimasi Berat (Ton)</label>
                                        <div style={{ position: 'relative' }}>
                                            <input type="number" step="0.1" min="0.1" className="form-control" name="beratTon" value={formData.beratTon} onChange={handleChange} placeholder="Contoh: 1.5" required />
                                            <Calculator size={18} style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }} />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Lokasi Penjemputan / Lahan</label>
                                        <div style={{ position: 'relative' }}>
                                            <input type="text" className="form-control" name="lokasi" value={formData.lokasi} onChange={handleChange} placeholder="Contoh: Balige, Toba" required />
                                            <MapPin size={18} style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }} />
                                        </div>
                                    </div>

                                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                                        <Calculator size={18} /> Kalkulasi Estimasi Nilai
                                    </button>
                                </form>

                                {estimasi !== null && (
                                    <motion.div className="form-result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                        <h4>Estimasi Nilai Tukar Anda</h4>
                                        <div className="highlight">Rp {estimasi.toLocaleString('id-ID')}</div>
                                        <button onClick={handleSubmit} className="btn btn-outline" style={{ marginTop: '1.5rem', width: '100%' }} disabled={submitting}>
                                            {submitting ? 'Mengirim...' : 'Simpan Data & Ajukan Penjemputan'}
                                        </button>
                                    </motion.div>
                                )}
                            </>
                        )}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default JualLimbah;
