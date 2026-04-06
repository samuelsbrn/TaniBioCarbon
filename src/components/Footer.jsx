import React from 'react';
import { Sprout, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <a href="#" className="logo">
              <Sprout className="logo-icon" size={28} />
              <span className="logo-text">TaniBioCarbon</span>
            </a>
            <p className="footer-desc">
              Platform digital marketplace bervisi ekonomi sirkular yang mengintegrasikan pengelolaan limbah pertanian secara berkelanjutan.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Tautan</h4>
            <ul className="footer-links">
              <li><a href="#about">Tentang Kami</a></li>
              <li><a href="#ecosystem">Ekosistem</a></li>
              <li><a href="#traction">Traksi & Dampak</a></li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h4 className="footer-title">Hubungi Kami</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>Institut Teknologi Del<br/>Kabupaten Toba, Sumatera Utara</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <a href="mailto:contact@tanibiocarbon.com">contact@tanibiocarbon.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} TaniBioCarbon. Seluruh Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
