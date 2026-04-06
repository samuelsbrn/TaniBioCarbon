import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { motion } from 'framer-motion'
import { Mail, Lock, User, AlertCircle, ArrowRight } from 'lucide-react'
import './Forms.css'

const Signup = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        fullName: '',
        role: 'farmer'
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSignup = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const { error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                        role: formData.role
                    }
                }
            })

            if (error) throw error
            alert('Signup successful! Check your email for confirmation.')
            navigate('/login')
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="page-wrapper">
            <header className="page-header">
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="page-title">Mulai Perjalanan Anda</h1>
                        <p className="page-subtitle">Bergabunglah dengan TaniBioCarbon untuk ekosistem pertanian yang lebih baik.</p>
                    </motion.div>
                </div>
            </header>

            <section className="section-padding">
                <div className="container">
                    <motion.div className="form-container" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                        <h2 className="text-center" style={{ marginBottom: '2rem' }}>Daftar Akun Baru</h2>
                        
                        {error && (
                            <div className="alert-error" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                                <AlertCircle size={20} />
                                <span>{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSignup}>
                            <div className="form-group">
                                <label className="form-label">Nama Lengkap</label>
                                <div style={{ position: 'relative' }}>
                                    <input type="text" name="fullName" className="form-control" onChange={handleChange} required placeholder="Masukkan Nama Lengkap" />
                                    <User size={18} style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }} />
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <div style={{ position: 'relative' }}>
                                    <input type="email" name="email" className="form-control" onChange={handleChange} required placeholder="email@contoh.com" />
                                    <Mail size={18} style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }} />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input type="password" name="password" className="form-control" onChange={handleChange} required placeholder="Minimal 6 karakter" />
                                    <Lock size={18} style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }} />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Sebagai Siapa Anda?</label>
                                <select name="role" className="form-control" onChange={handleChange} value={formData.role}>
                                    <option value="farmer">Petani (Penjual Limbah)</option>
                                    <option value="industry">Industri (Pembeli Biomassa)</option>
                                </select>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                                {loading ? 'Memproses...' : 'Daftar Sekarang'} <ArrowRight size={18} strokeWidth={3} />
                            </button>
                        </form>
                        
                        <div className="text-center" style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>
                            Sudah punya akun? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Login di sini</Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default Signup
