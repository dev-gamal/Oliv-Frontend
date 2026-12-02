import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logoTransparent from '../../assets/logo-transparent.png';

export const MobileNavDrawer = ({ isOpen, onClose }) => {
  const { currentUser, logoutUser, openCreateModal } = useApp();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleProfileClick = () => {
    onClose();
    if (!currentUser) return;
    if (currentUser.role === 'driver') {
      navigate('/driver-dashboard');
    } else if (currentUser.role === 'merchant') {
      navigate('/merchant-dashboard');
    } else if (currentUser.role === 'admin') {
      navigate('/admin-dashboard');
    } else {
      navigate('/client-dashboard');
    }
  };

  return (
    <>
      <div className="mobile-nav-backdrop open" onClick={onClose} style={{ display: 'block' }}></div>
      <aside className="mobile-nav-drawer open" aria-label="Navigation mobile" style={{ display: 'flex' }}>
        <div className="mobile-drawer-header">
          <NavLink to="/" onClick={onClose} className="brand-wrapper">
            <img src={logoTransparent} alt="O'liv Maroc" style={{ height: '38px', width: 'auto' }} />
          </NavLink>
          <button type="button" className="mobile-drawer-close-btn" onClick={onClose} aria-label="Fermer le menu">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* User profile card in drawer */}
        {currentUser && (
          <div className="mobile-drawer-user-card" onClick={handleProfileClick} style={{ display: 'flex', cursor: 'pointer' }}>
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
              alt="Avatar"
              className="mobile-drawer-avatar"
            />
            <div className="mobile-drawer-user-info">
              <strong>{currentUser.name}</strong>
              <span className="badge-role">
                {currentUser.role === 'driver'
                  ? 'Livreur'
                  : currentUser.role === 'merchant'
                  ? 'Marchand'
                  : currentUser.role === 'admin'
                  ? 'Administrateur'
                  : 'Client'}
              </span>
            </div>
            <button
              type="button"
              className="mobile-drawer-dashboard-link"
              onClick={(e) => {
                e.stopPropagation();
                handleProfileClick();
              }}
              title="Mon Tableau de bord"
            >
              <i className="fa-solid fa-gauge-high"></i>
            </button>
          </div>
        )}

        {/* Navigation List */}
        <nav className="mobile-drawer-nav">
          <NavLink
            to="/"
            onClick={onClose}
            className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
            end
          >
            <i className="fa-solid fa-house"></i> <span>Accueil</span>
          </NavLink>
          <NavLink
            to="/annonces"
            onClick={onClose}
            className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-bullhorn"></i> <span>Les Annonces</span>
          </NavLink>
          <NavLink
            to="/about"
            onClick={onClose}
            className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-circle-info"></i> <span>À Propos</span>
          </NavLink>
          <NavLink
            to="/contact"
            onClick={onClose}
            className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
          >
            <i className="fa-solid fa-headset"></i> <span>Contact</span>
          </NavLink>
        </nav>

        {/* Quick Action */}
        <div className="mobile-drawer-actions">
          <button
            type="button"
            className="btn btn-black btn-block"
            onClick={() => {
              onClose();
              openCreateModal();
            }}
          >
            <i className="fa-solid fa-plus-circle" style={{ color: '#10b981' }}></i> Publier une Course
          </button>
        </div>

        {/* Auth Buttons */}
        {!currentUser ? (
          <div className="mobile-drawer-auth" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              type="button"
              className="btn btn-outline btn-block"
              onClick={() => {
                onClose();
                navigate('/login');
              }}
            >
              <i className="fa-solid fa-right-to-bracket"></i> Connexion
            </button>
            <button
              type="button"
              className="btn btn-black btn-block"
              onClick={() => {
                onClose();
                navigate('/register');
              }}
            >
              <i className="fa-solid fa-user-plus"></i> Inscription
            </button>
          </div>
        ) : (
          <div className="mobile-drawer-logout" style={{ display: 'block' }}>
            <button
              type="button"
              className="btn btn-outline btn-block"
              onClick={() => {
                onClose();
                logoutUser();
                navigate('/');
              }}
              style={{ color: '#ef4444', borderColor: '#fecaca' }}
            >
              <i className="fa-solid fa-power-off"></i> Se déconnecter
            </button>
          </div>
        )}

        <div className="mobile-drawer-footer">
          <p><i className="fa-solid fa-shield-halved" style={{ color: '#10b981' }}></i> 100% Cash COD • 0% Commission</p>
          <small>© 2026 O'liv Maroc SARL</small>
        </div>
      </aside>
    </>
  );
};

export default MobileNavDrawer;
