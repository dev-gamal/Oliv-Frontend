import { NavLink, useNavigate } from 'react-router-dom';
import {
  Gauge,
  Headphones,
  Home,
  Info,
  Languages,
  LogIn,
  LogOut,
  Megaphone,
  PlusCircle,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useDeliveries } from '../../hooks/useDeliveries';
import { useI18n } from '../../i18n/i18nContextDef';
import { getDefaultAvatar } from '../../constants';
import logoTransparent from '../../assets/logo-transparent.png';

export const MobileNavDrawer = ({ isOpen, onClose }) => {
  const { user: currentUser, logout } = useAuth();
  const { openCreateModal } = useDeliveries();
  const { lang, toggleLang, t } = useI18n();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleProfileClick = () => {
    onClose();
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

  return (
    <>
      <div className="mobile-nav-backdrop open" onClick={onClose} style={{ display: 'block' }} />
      <aside className="mobile-nav-drawer open" aria-label="Navigation mobile" style={{ display: 'flex' }}>
        <div className="mobile-drawer-header">
          <NavLink to="/" onClick={onClose} className="brand-wrapper">
            <img src={logoTransparent} alt="O'liv Maroc" style={{ height: '38px', width: 'auto' }} />
          </NavLink>
          <button type="button" className="mobile-drawer-close-btn" onClick={onClose} aria-label="Fermer le menu">
            <X size={16} />
          </button>
        </div>

        {currentUser && (
          <div className="mobile-drawer-user-card" onClick={handleProfileClick} style={{ display: 'flex', cursor: 'pointer' }}>
            <img
              src={currentUser.avatar || getDefaultAvatar(currentUser.role)}
              alt={currentUser.name}
              className="mobile-drawer-avatar"
            />
            <div className="mobile-drawer-user-info">
              <strong>{currentUser.name}</strong>
              <span className="badge-role">{t(`roles.${currentUser.role}`, currentUser.role)}</span>
            </div>
            <button
              type="button"
              className="mobile-drawer-dashboard-link"
              onClick={(e) => {
                e.stopPropagation();
                handleProfileClick();
              }}
              title={t('nav.dashboard')}
            >
              <Gauge size={15} />
            </button>
          </div>
        )}

        <nav className="mobile-drawer-nav">
          <NavLink to="/" onClick={onClose} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`} end>
            <Home size={16} /> <span>{t('nav.home')}</span>
          </NavLink>
          <NavLink to="/annonces" onClick={onClose} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}>
            <Megaphone size={16} /> <span>{t('nav.listings')}</span>
          </NavLink>
          <NavLink to="/about" onClick={onClose} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}>
            <Info size={16} /> <span>{t('nav.about')}</span>
          </NavLink>
          <NavLink to="/contact" onClick={onClose} className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}>
            <Headphones size={16} /> <span>{t('nav.contact')}</span>
          </NavLink>
        </nav>

        <div className="mobile-drawer-actions" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            type="button"
            className="btn btn-black btn-block"
            onClick={() => {
              onClose();
              openCreateModal();
            }}
          >
            <PlusCircle size={16} color="#10b981" /> {t('nav.publishRide')}
          </button>
          <button type="button" className="btn btn-outline btn-block" onClick={toggleLang}>
            <Languages size={15} /> {lang === 'fr' ? 'العربية (RTL)' : 'Français (LTR)'}
          </button>
        </div>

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
              <LogIn size={15} /> {t('nav.login')}
            </button>
            <button
              type="button"
              className="btn btn-black btn-block"
              onClick={() => {
                onClose();
                navigate('/register');
              }}
            >
              <UserPlus size={15} /> {t('nav.register')}
            </button>
          </div>
        ) : (
          <div className="mobile-drawer-logout" style={{ display: 'block' }}>
            <button
              type="button"
              className="btn btn-outline btn-block"
              onClick={async () => {
                onClose();
                await logout();
                navigate('/');
              }}
              style={{ color: '#ef4444', borderColor: '#fecaca' }}
            >
              <LogOut size={15} /> {t('nav.logout')}
            </button>
          </div>
        )}

        <div className="mobile-drawer-footer">
          <span>{t('brand')}</span>
          <small>Tout. Partout. Pour vous.</small>
        </div>
      </aside>
    </>
  );
};

export default MobileNavDrawer;
