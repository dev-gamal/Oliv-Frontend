import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logoWhite from '../../assets/logo-white.png';

export const Footer = () => {
  const { loginAsAdmin } = useApp();
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="brand-wrapper">
            <img src={logoWhite} alt="O'liv Maroc" className="brand-logo-img" style={{ height: '52px' }} />
          </div>
          <p>
            O'liv Maroc — La super-app marocaine qui livre tout, partout. Courses, repas, colis, achats, services... Tout. Partout. Pour vous.
          </p>
          <div className="footer-social-row">
            <a href="#" className="footer-social-btn" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="footer-social-btn" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#" className="footer-social-btn" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="https://wa.me/212661458923" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li><NavLink to="/">Accueil</NavLink></li>
            <li><NavLink to="/annonces">Les Annonces</NavLink></li>
            <li><NavLink to="/about">À Propos</NavLink></li>
            <li><NavLink to="/contact">Contact & Support</NavLink></li>
            <li>
              <a
                href="#admin"
                onClick={(e) => {
                  e.preventDefault();
                  loginAsAdmin();
                  navigate('/admin-dashboard');
                }}
                style={{ color: '#ef4444' }}
              >
                <i className="fa-solid fa-shield-halved"></i> Espace Admin
              </a>
            </li>
            <li><NavLink to="/login">Espace Connexion</NavLink></li>
            <li><NavLink to="/register">Créer un Compte</NavLink></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Villes Couvertes</h4>
          <ul className="footer-links">
            <li><a href="#villes">Casablanca</a></li>
            <li><a href="#villes">Rabat & Salé</a></li>
            <li><a href="#villes">Marrakech</a></li>
            <li><a href="#villes">Tanger & Tétouan</a></li>
            <li><a href="#villes">Fès & Meknès</a></li>
            <li><a href="#villes">Agadir</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Sécurité & Support</h4>
          <ul className="footer-links">
            <li><a href="#securite"><i className="fa-solid fa-id-card"></i> Vérification CIN Livreurs</a></li>
            <li><a href="#securite"><i className="fa-solid fa-shield-halved"></i> Code OTP de remise sécurisé</a></li>
            <li><a href="#securite"><i className="fa-solid fa-satellite"></i> Suivi GPS satellite 24/7</a></li>
            <li><a href="https://wa.me/212661458923" target="_blank" rel="noreferrer"><i className="fa-brands fa-whatsapp"></i> Assistance WhatsApp 24/7</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 O'liv Maroc. Tous droits réservés. Tout. Partout. Pour vous.</span>
        <span>La super-app marocaine qui livre tout, partout 🇲🇦</span>
      </div>
    </footer>
  );
};

export default Footer;
