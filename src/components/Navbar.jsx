import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Sprout, Menu, X, LogOut, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            subscription.unsubscribe();
        };
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/');
        setMobileMenuOpen(false);
    };

    const closeMenu = () => setMobileMenuOpen(false);

    return (
        <nav className={`navbar ${scrolled || location.pathname !== '/' ? 'scrolled glass' : ''}`}>
            <div className="container nav-content">
                <Link to="/" className="logo" onClick={closeMenu}>
                    <Sprout className="logo-icon" size={32} />
                    <span className="logo-text">TaniBioCarbon</span>
                </Link>

                <div className="nav-links desktop-only">
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Beranda</Link>
                    <Link to="/jual-limbah" className={`nav-link ${location.pathname === '/jual-limbah' ? 'active' : ''}`}>Jual Limbah</Link>
                    <Link to="/beli-biomassa" className={`nav-link ${location.pathname === '/beli-biomassa' ? 'active' : ''}`}>Beli Biomassa</Link>
                    <Link to="/kredit-karbon" className={`nav-link ${location.pathname === '/kredit-karbon' ? 'active' : ''}`}>Dasbor Karbon</Link>
                </div>

                <div className="nav-actions desktop-only">
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)', fontSize: '0.9rem', fontWeight: '500' }}>
                                <User size={18} />
                                <span>{user.user_metadata.full_name || user.email}</span>
                            </div>
                            <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                                <LogOut size={18} /> Masuk Keluar
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-primary">Masuk</Link>
                    )}
                </div>

                <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="mobile-menu glass">
                    <Link to="/" className="nav-link" onClick={closeMenu}>Beranda</Link>
                    <Link to="/jual-limbah" className="nav-link" onClick={closeMenu}>Jual Limbah</Link>
                    <Link to="/beli-biomassa" className="nav-link" onClick={closeMenu}>Beli Biomassa</Link>
                    <Link to="/kredit-karbon" className="nav-link" onClick={closeMenu}>Dasbor Karbon</Link>
                    
                    {user ? (
                        <>
                            <div style={{ padding: '0.5rem 0', color: 'var(--primary-color)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                <User size={18} /> {user.user_metadata.full_name || user.email}
                            </div>
                            <button onClick={handleLogout} className="btn btn-outline" style={{ width: '100%' }}>Keluar</button>
                        </>
                    ) : (
                        <Link to="/login" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={closeMenu}>Masuk</Link>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
