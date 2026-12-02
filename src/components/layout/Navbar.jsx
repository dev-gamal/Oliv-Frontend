import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import logoTransparent from '../../assets/logo-transparent.png';

export const Navbar = ({ onToggleMobileNav }) => {
  const {
    currentUser,
    logoutUser,
    notifications,
    isNotificationsOpen,
    setIsNotificationsOpen
  } = useApp();
  const navigate = useNavigate();

  const handleProfileClick = () => {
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

  const getRoleBadge = (role) => {
    switch (role) {
      case 'driver':
        return { label: 'Livreur (Transporteur)', color: '#18181b' };
      case 'merchant':
        return { label: 'Marchand Pro (Boutique)', color: '#059669' };
      case 'admin':
        return { label: 'Admin (Superviseur)', color: '#dc2626' };
      case 'client':
      default:
        return { label: 'Client (Expéditeur)', color: '#059669' };
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <NavLink to="/" className="brand-wrapper">
          <img src={logoTransparent} alt="O'liv Maroc" className="brand-logo-img" />
        </NavLink>

        {/* Desktop Navigation Links */}
        <ul className="nav-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              end
            >
              <i className="fa-solid fa-house"></i> Accueil
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/annonces"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-solid fa-bullhorn"></i> Les Annonces
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-solid fa-circle-info"></i> À Propos
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-solid fa-headset"></i> Contact
            </NavLink>
          </li>
        </ul>

        {/* Right side Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {!currentUser ? (
            <>
              <button
                type="button"
                className="btn btn-outline btn-sm nav-auth-desktop-btn"
                onClick={() => navigate('/login')}
              >
                <i className="fa-solid fa-right-to-bracket"></i> Connexion
              </button>
              <button
                type="button"
                className="btn btn-black btn-sm nav-auth-desktop-btn"
                onClick={() => navigate('/register')}
              >
                <i className="fa-solid fa-user-plus"></i> Inscription
              </button>
            </>
          ) : (
            <div
              className="user-profile-badge"
              onClick={handleProfileClick}
              title="Accéder à mon Dashboard"
              style={{ display: 'flex', cursor: 'pointer' }}
            >
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                alt={currentUser.name}
              />
              <div className="user-profile-meta-wrap" style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                <span className="user-profile-name" style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--oliv-black)' }}>
                  {currentUser.name}
                </span>
                <span
                  className="user-profile-role"
                  style={{ fontSize: '0.7rem', fontWeight: 700, color: getRoleBadge(currentUser.role).color }}
                >
                  {getRoleBadge(currentUser.role).label}
                </span>
              </div>
              <button
                type="button"
                className="user-profile-logout-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  logoutUser();
                  navigate('/');
                }}
                title="Se déconnecter"
                style={{
                  marginLeft: '8px',
                  background: '#f4f4f5',
                  border: '1px solid #e4e4e7',
                  borderRadius: '50%',
                  width: '26px',
                  height: '26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ef4444',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                <i className="fa-solid fa-power-off"></i>
              </button>
            </div>
          )}

          {/* Notification Bell */}
          <div className="nav-notification-wrap" style={{ position: 'relative' }}>
            <button
              type="button"
              className="nav-bell-btn"
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              title="Notifications en direct"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1px solid var(--oliv-gray-200)',
                background: '#ffffff',
                color: 'var(--oliv-black)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <i className="fa-regular fa-bell"></i>
              {notifications.length > 0 && (
                <span
                  className="nav-bell-badge"
                  style={{
                    position: 'absolute',
                    top: '-2px',
                    right: '-2px',
                    background: '#ef4444',
                    color: '#ffffff',
                    fontSize: '0.62rem',
                    fontWeight: 800,
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #ffffff'
                  }}
                >
                  {notifications.length}
                </span>
              )}
            </button>

            {isNotificationsOpen && (
              <div
                className="nav-notifications-dropdown"
                style={{
                  display: 'block',
                  position: 'absolute',
                  right: 0,
                  top: '46px',
                  width: '320px',
                  background: '#ffffff',
                  border: '1px solid var(--oliv-gray-200)',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-float)',
                  zIndex: 1000,
                  padding: '0.85rem',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid var(--oliv-gray-100)',
                    paddingBottom: '0.5rem',
                    marginBottom: '0.5rem'
                  }}
                >
                  <strong style={{ fontSize: '0.85rem', color: 'var(--oliv-black)' }}>
                    Notifications Live
                  </strong>
                  <span style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: 700 }}>
                    <i className="fa-solid fa-circle" style={{ fontSize: '0.5rem' }}></i> En direct
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '260px', overflowY: 'auto' }}>
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      style={{
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-sm)',
                        background: '#fafaf9',
                        border: '1px solid var(--oliv-gray-200)',
                        fontSize: '0.78rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: notif.color || '#10b981' }}>
                        <i className={`fa-solid ${notif.icon || 'fa-bell'}`}></i>
                        <span>{notif.title}</span>
                      </div>
                      <p style={{ margin: '3px 0 0', color: 'var(--oliv-gray-500)', fontSize: '0.72rem' }}>
                        {notif.text}
                      </p>
                      <span style={{ fontSize: '0.65rem', color: 'var(--oliv-gray-400)' }}>{notif.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            className="mobile-menu-toggle-btn"
            onClick={onToggleMobileNav}
            aria-label="Menu navigation"
            title="Menu"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
