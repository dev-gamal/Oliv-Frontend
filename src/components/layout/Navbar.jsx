import { NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Headphones,
  Home,
  Info,
  Languages,
  LogIn,
  Megaphone,
  Menu,
  Power,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useUI';
import { useI18n } from '../../i18n/i18nContextDef';
import { getDefaultAvatar } from '../../constants';
import AppIcon from '../common/AppIcon';
import logoTransparent from '../../assets/logo-transparent.png';

export const Navbar = ({ onToggleMobileNav }) => {
  const { user: currentUser, logout } = useAuth();
  const { notifications, isNotificationsOpen, setIsNotificationsOpen } = useNotifications();
  const { lang, toggleLang, t } = useI18n();
  const navigate = useNavigate();

  const handleProfileClick = () => {
    if (!currentUser) return;
    if (currentUser.role === 'driver') {
      navigate('/driver-dashboard');
    } else if (currentUser.role === 'merchant') {
      navigate('/merchant-dashboard');
    } else if (currentUser.role === 'admin' || currentUser.role === 'dispatch' || currentUser.role === 'finance') {
      navigate('/admin-dashboard');
    } else {
      navigate('/client-dashboard');
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'driver':
        return { label: t('roles.driver'), color: '#18181b' };
      case 'merchant':
        return { label: t('roles.merchant'), color: '#059669' };
      case 'dispatch':
        return { label: t('roles.dispatch'), color: '#2563eb' };
      case 'finance':
        return { label: t('roles.finance'), color: '#7c3aed' };
      case 'admin':
        return { label: t('roles.admin'), color: '#dc2626' };
      case 'client':
      default:
        return { label: t('roles.client'), color: '#059669' };
    }
  };

  const handleLogout = async (e) => {
    e.stopPropagation();
    await logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand-wrapper">
          <img src={logoTransparent} alt="O'liv Maroc" className="brand-logo-img" />
        </NavLink>

        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
              <Home size={15} /> {t('nav.home')}
            </NavLink>
          </li>
          <li>
            <NavLink to="/annonces" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Megaphone size={15} /> {t('nav.listings')}
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Info size={15} /> {t('nav.about')}
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Headphones size={15} /> {t('nav.contact')}
            </NavLink>
          </li>
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <button
            type="button"
            onClick={toggleLang}
            className="btn btn-outline btn-sm"
            title={lang === 'fr' ? 'التبديل إلى العربية' : 'Passer en Français'}
            style={{ padding: '0.35rem 0.7rem', fontSize: '0.75rem' }}
          >
            <Languages size={14} /> {lang === 'fr' ? 'العربية' : 'FR'}
          </button>

          {!currentUser ? (
            <>
              <button
                type="button"
                className="btn btn-outline btn-sm nav-auth-desktop-btn"
                onClick={() => navigate('/login')}
              >
                <LogIn size={14} /> {t('nav.login')}
              </button>
              <button
                type="button"
                className="btn btn-black btn-sm nav-auth-desktop-btn"
                onClick={() => navigate('/register')}
              >
                <UserPlus size={14} /> {t('nav.register')}
              </button>
            </>
          ) : (
            <div
              className="user-profile-badge"
              onClick={handleProfileClick}
              title={t('nav.dashboard')}
              style={{ display: 'flex', cursor: 'pointer' }}
            >
              <img
                src={currentUser.avatar || getDefaultAvatar(currentUser.role)}
                alt={currentUser.name}
              />
              <div className="user-profile-meta-wrap" style={{ display: 'flex', flexDirection: 'column', textAlign: 'start' }}>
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
                onClick={handleLogout}
                title={t('nav.logout')}
                style={{
                  marginInlineStart: '8px',
                  background: '#f4f4f5',
                  border: '1px solid #e4e4e7',
                  borderRadius: '50%',
                  width: '26px',
                  height: '26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ef4444',
                  cursor: 'pointer',
                }}
              >
                <Power size={13} />
              </button>
            </div>
          )}

          <div className="nav-notification-wrap" style={{ position: 'relative' }}>
            <button
              type="button"
              className="nav-bell-btn"
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              title={t('nav.notificationsLive')}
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
                position: 'relative',
              }}
            >
              <Bell size={16} />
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
                    border: '2px solid #ffffff',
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
                  insetInlineEnd: 0,
                  top: '46px',
                  width: '320px',
                  background: '#ffffff',
                  border: '1px solid var(--oliv-gray-200)',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-float)',
                  zIndex: 1000,
                  padding: '0.85rem',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid var(--oliv-gray-100)',
                    paddingBottom: '0.5rem',
                    marginBottom: '0.5rem',
                  }}
                >
                  <strong style={{ fontSize: '0.85rem', color: 'var(--oliv-black)' }}>
                    {t('nav.notificationsLive')}
                  </strong>
                  <span style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: 700 }}>
                    ● {t('nav.live')}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '260px', overflowY: 'auto' }}>
                  {notifications.length === 0 ? (
                    <p style={{ fontSize: '0.78rem', color: 'var(--oliv-gray-500)', padding: '0.5rem 0' }}>
                      {t('nav.noNotifications')}
                    </p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        style={{
                          padding: '0.5rem',
                          borderRadius: 'var(--radius-sm)',
                          background: '#fafaf9',
                          border: '1px solid var(--oliv-gray-200)',
                          fontSize: '0.78rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: notif.color || '#10b981' }}>
                          <AppIcon name={notif.icon || 'fa-bell'} size={14} />
                          <span>{notif.title}</span>
                        </div>
                        <p style={{ margin: '3px 0 0', color: 'var(--oliv-gray-500)', fontSize: '0.72rem' }}>
                          {notif.text}
                        </p>
                        <span style={{ fontSize: '0.65rem', color: 'var(--oliv-gray-400)' }}>{notif.time}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-toggle-btn"
            onClick={onToggleMobileNav}
            aria-label="Menu navigation"
            title="Menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
