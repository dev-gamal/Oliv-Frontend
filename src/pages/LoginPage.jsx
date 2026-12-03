import { useState } from 'react';
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import { Bike, LogIn, Shield, Store, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToastActions } from '../hooks/useUI';
import { useI18n } from '../i18n/i18nContextDef';
import { USE_MOCKS, getDefaultAvatar, mapBackendRoleToUi } from '../constants';
import { playNotificationChime } from '../utils/audio';
import logoTransparent from '../assets/logo-transparent.png';

function dashboardForRole(uiRole) {
  switch (uiRole) {
    case 'driver':
      return '/driver-dashboard';
    case 'merchant':
      return '/merchant-dashboard';
    case 'admin':
    case 'dispatch':
    case 'finance':
      return '/admin-dashboard';
    case 'client':
    default:
      return '/client-dashboard';
  }
}

export const LoginPage = () => {
  const { login, loginAsDemoRole, loading } = useAuth();
  const { showToast } = useToastActions();
  const { t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifiant, setIdentifiant] = useState(USE_MOCKS ? 'client@oliv.ma' : '');
  const [motDePasse, setMotDePasse] = useState(USE_MOCKS ? '123456' : '');
  const [errorMsg, setErrorMsg] = useState('');

  const handleQuickDemo = (uiRole, toastTitle, toastType = 'success') => {
    if (!USE_MOCKS) return;
    const demoUser = loginAsDemoRole(uiRole);
    if (!demoUser) return;
    playNotificationChime('success');
    showToast(toastTitle, `Connecté en tant que ${demoUser.name} (${uiRole})`, toastType);
    navigate(dashboardForRole(uiRole));
  };

  const handleManualLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (USE_MOCKS) {
      if (identifiant.includes('livreur') || identifiant.includes('driver')) {
        handleQuickDemo('driver', 'Connexion réussie');
      } else if (identifiant.includes('marchand') || identifiant.includes('boutique') || identifiant.includes('merchant')) {
        handleQuickDemo('merchant', 'Connexion réussie');
      } else if (identifiant.includes('admin')) {
        handleQuickDemo('admin', 'Superviseur Connecté', 'info');
      } else {
        handleQuickDemo('client', 'Connexion réussie');
      }
      return;
    }

    try {
      const response = await login(identifiant.trim(), motDePasse);
      const uiRole = mapBackendRoleToUi(response.role);
      playNotificationChime('success');
      showToast('Connexion réussie', `Bienvenue ${response.nomComplet}`, 'success');
      const fromPath = location.state?.from?.pathname;
      navigate(fromPath || dashboardForRole(uiRole), { replace: true });
    } catch (err) {
      const message = err?.message || 'Identifiants invalides.';
      setErrorMsg(message);
      showToast('Échec de connexion', message, 'warning');
    }
  };

  return (
    <div className="view-container">
      <div className="container" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.5rem 2rem', maxWidth: '660px', width: '100%', boxShadow: 'var(--shadow-float)' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <img src={logoTransparent} alt="O'liv Maroc" style={{ height: '54px', margin: '0 auto 0.75rem', display: 'block' }} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--oliv-black)' }}>{t('auth.loginTitle')}</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--oliv-gray-500)', marginTop: '4px' }}>{t('auth.loginSubtitle')}</p>
          </div>

          {USE_MOCKS && (
            <>
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--oliv-gray-400)', marginBottom: '0.85rem', textAlign: 'center' }}>
                  {t('auth.demoQuickTitle')}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.85rem' }}>
                  <div
                    onClick={() => handleQuickDemo('client', 'Connexion réussie')}
                    style={{ border: '2px solid #059669', borderRadius: 'var(--radius-lg)', padding: '1.15rem 0.85rem', cursor: 'pointer', background: '#ffffff', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}
                  >
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 0.65rem', border: '3px solid #059669' }}>
                      <img src={getDefaultAvatar('client')} alt="Mehdi Alami" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span className="meta-chip" style={{ background: '#ecfdf5', color: '#059669', fontWeight: 800, fontSize: '0.68rem', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <User size={11} /> Client
                    </span>
                    <h4 style={{ fontWeight: 800, fontSize: '0.95rem', margin: '2px 0', color: 'var(--oliv-black)' }}>Mehdi Alami</h4>
                    <p style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)', marginBottom: '0.75rem' }}>Expéditeur • Casa</p>
                    <button type="button" className="btn btn-sm btn-black" style={{ width: '100%', fontSize: '0.75rem', padding: '6px 8px', background: '#059669', borderColor: '#059669', fontWeight: 700 }}>
                      Entrer Client
                    </button>
                  </div>

                  <div
                    onClick={() => handleQuickDemo('driver', 'Connexion réussie')}
                    style={{ border: '2px solid #18181b', borderRadius: 'var(--radius-lg)', padding: '1.15rem 0.85rem', cursor: 'pointer', background: '#ffffff', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}
                  >
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 0.65rem', border: '3px solid #18181b' }}>
                      <img src={getDefaultAvatar('driver')} alt="Youssef B." style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span className="meta-chip" style={{ background: '#f4f4f5', color: '#18181b', fontWeight: 800, fontSize: '0.68rem', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Bike size={11} /> Livreur
                    </span>
                    <h4 style={{ fontWeight: 800, fontSize: '0.95rem', margin: '2px 0', color: 'var(--oliv-black)' }}>Youssef B.</h4>
                    <p style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)', marginBottom: '0.75rem' }}>Kangoo • 142 trips</p>
                    <button type="button" className="btn btn-sm btn-black" style={{ width: '100%', fontSize: '0.75rem', padding: '6px 8px', background: '#18181b', borderColor: '#18181b', fontWeight: 700 }}>
                      Entrer Livreur
                    </button>
                  </div>

                  <div
                    onClick={() => handleQuickDemo('merchant', 'Connexion réussie')}
                    style={{ border: '2px solid #059669', borderRadius: 'var(--radius-lg)', padding: '1.15rem 0.85rem', cursor: 'pointer', background: '#ffffff', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}
                  >
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 0.65rem', border: '3px solid #059669' }}>
                      <img src={getDefaultAvatar('merchant')} alt="Anas Tazi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span className="meta-chip" style={{ background: '#ecfdf5', color: '#059669', fontWeight: 800, fontSize: '0.68rem', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Store size={11} /> Marchand
                    </span>
                    <h4 style={{ fontWeight: 800, fontSize: '0.95rem', margin: '2px 0', color: 'var(--oliv-black)' }}>Anas Tazi</h4>
                    <p style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)', marginBottom: '0.75rem' }}>Atlas Craft • COD</p>
                    <button type="button" className="btn btn-sm btn-black" style={{ width: '100%', fontSize: '0.75rem', padding: '6px 8px', background: '#059669', borderColor: '#059669', fontWeight: 700 }}>
                      Entrer Marchand
                    </button>
                  </div>

                  <div
                    onClick={() => handleQuickDemo('admin', 'Superviseur Connecté', 'info')}
                    style={{ border: '2px solid #0c0c0e', borderRadius: 'var(--radius-lg)', padding: '1.15rem 0.85rem', cursor: 'pointer', background: '#ffffff', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}
                  >
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 0.65rem', border: '3px solid #0c0c0e' }}>
                      <img src={getDefaultAvatar('admin')} alt="Amine B." style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span className="meta-chip" style={{ background: '#fee2e2', color: '#b91c1c', fontWeight: 800, fontSize: '0.68rem', marginBottom: '4px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Shield size={11} /> Admin
                    </span>
                    <h4 style={{ fontWeight: 800, fontSize: '0.95rem', margin: '2px 0', color: 'var(--oliv-black)' }}>Amine B.</h4>
                    <p style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)', marginBottom: '0.75rem' }}>Superviseur HQ</p>
                    <button type="button" className="btn btn-sm btn-black" style={{ width: '100%', fontSize: '0.75rem', padding: '6px 8px', background: '#0c0c0e', borderColor: '#0c0c0e', fontWeight: 700 }}>
                      Entrer Admin
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--oliv-gray-200)' }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-400)', textTransform: 'uppercase', fontWeight: 700 }}>
                  {t('auth.orCredentials')}
                </span>
                <div style={{ flex: 1, height: '1px', background: 'var(--oliv-gray-200)' }} />
              </div>
            </>
          )}

          {errorMsg && (
            <div style={{ marginBottom: '1rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', fontSize: '0.85rem', fontWeight: 600 }}>
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleManualLogin}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">{t('auth.identifierLabel')}</label>
              <input
                type="text"
                className="form-input"
                value={identifiant}
                onChange={(e) => setIdentifiant(e.target.value)}
                placeholder="+212612345678 ou nom@oliv.ma"
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">{t('auth.passwordLabel')}</label>
              <input
                type="password"
                className="form-input"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                required
              />
            </div>

            <button type="submit" disabled={loading} className="btn btn-black" style={{ width: '100%', fontSize: '0.95rem', padding: '0.75rem' }}>
              <LogIn size={16} /> {loading ? t('common.loading') : t('auth.submitLogin')}
            </button>

            <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--oliv-gray-500)' }}>
              {t('auth.noAccount')}{' '}
              <NavLink to="/register" style={{ color: 'var(--oliv-black)', fontWeight: 800, textDecoration: 'underline' }}>
                {t('auth.createAccountLink')}
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
