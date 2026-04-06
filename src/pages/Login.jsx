import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { motion } from 'framer-motion'
import { Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react'
import './Forms.css'

const Login = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password
            })

            if (error) throw error
            navigate('/')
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
                        <h1 className="page-title">Selamat Datang Kembali</h1>
                        <p className="page-subtitle">Masuk ke akun Anda untuk mulai mengelola limbah atau memesan biomassa.</p>
                    </motion.div>
                </div>
            </header>

            <section className="section-padding">
                <div className="container">
                    <motion.div className="form-container" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                        <h2 className="text-center" style={{ marginBottom: '2rem' }}>Masuk (Login)</h2>
                        
                        {error && (
                            <div className="alert-error" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                                <AlertCircle size={20} />
                                <span>{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleLogin}>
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
                                    <input type="password" name="password" className="form-control" onChange={handleChange} required placeholder="Masukkan password Anda" />
                                    <Lock size={18} style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }} />
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                                {loading ? 'Memproses...' : 'Masuk dan Kelola'} <ArrowRight size={18} strokeWidth={3} />
                            </button>
                        </form>
                        
                        <div className="text-center" style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>
                            Belum punya akun? <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Daftar di sini</Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default Login
