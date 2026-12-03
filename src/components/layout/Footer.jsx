import { NavLink, useNavigate } from 'react-router-dom';
import { IdCard, MessageCircle, Radar, Shield } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToastActions } from '../../hooks/useUI';
import { USE_MOCKS } from '../../constants';
import logoWhite from '../../assets/logo-white.png';

export const Footer = () => {
  const { loginAsDemoRole } = useAuth();
  const { showToast } = useToastActions();
  const navigate = useNavigate();

  const handleAdminClick = (e) => {
    e.preventDefault();
    if (USE_MOCKS) {
      const user = loginAsDemoRole('admin');
      if (user) {
        showToast('Superviseur Connecté', `Connecté en tant que ${user.name} (Admin HQ O'liv)`, 'info');
        navigate('/admin-dashboard');
        return;
      }
    }
    navigate('/admin-dashboard');
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="brand-wrapper">
            <img src={logoWhite} alt="O'liv Maroc" className="brand-logo-img" style={{ height: '52px' }} />
          </div>
          <p>
            O&apos;liv Maroc — La super-app marocaine qui livre tout, partout. Courses, repas, colis, achats, services... Tout. Partout. Pour vous.
          </p>
          <div className="footer-social-row">
            <a href="https://wa.me/212661458923" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="WhatsApp">
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li><NavLink to="/">Accueil</NavLink></li>
            <li><NavLink to="/annonces">Les Annonces</NavLink></li>
            <li><NavLink to="/about">À Propos</NavLink></li>
            <li><NavLink to="/contact">Contact &amp; Support</NavLink></li>
            {USE_MOCKS && (
              <li>
                <a href="#admin" onClick={handleAdminClick} style={{ color: '#ef4444' }}>
                  <Shield size={14} /> Espace Admin (Démo)
                </a>
              </li>
            )}
            <li><NavLink to="/login">Espace Connexion</NavLink></li>
            <li><NavLink to="/register">Créer un Compte</NavLink></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Villes Couvertes</h4>
          <ul className="footer-links">
            <li><a href="#villes">Casablanca</a></li>
            <li><a href="#villes">Rabat &amp; Salé</a></li>
            <li><a href="#villes">Marrakech</a></li>
            <li><a href="#villes">Tanger &amp; Tétouan</a></li>
            <li><a href="#villes">Fès &amp; Meknès</a></li>
            <li><a href="#villes">Agadir</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Sécurité &amp; Support</h4>
          <ul className="footer-links">
            <li><a href="#securite"><IdCard size={14} /> Vérification CIN Livreurs</a></li>
            <li><a href="#securite"><Shield size={14} /> Code OTP de remise sécurisé</a></li>
            <li><a href="#securite"><Radar size={14} /> Suivi GPS satellite 24/7</a></li>
            <li>
              <a href="https://wa.me/212661458923" target="_blank" rel="noreferrer">
                <MessageCircle size={14} /> Assistance WhatsApp 24/7
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 O&apos;liv Maroc. Tous droits réservés. Tout. Partout. Pour vous.</span>
        <span>La super-app marocaine qui livre tout, partout</span>
      </div>
    </footer>
  );
};

export default Footer;
