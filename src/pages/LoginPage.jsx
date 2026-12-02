import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import logoTransparent from '../assets/logo-transparent.png';

export const LoginPage = () => {
  const {
    loginAsClient,
    loginAsDriver,
    loginAsMerchant,
    loginAsAdmin,
    setCurrentUser,
    showToast
  } = useApp();
  const navigate = useNavigate();

  const [username, setUsername] = useState('client@oliv.ma');
  const [password, setPassword] = useState('123456');

  const handleQuickClient = () => {
    loginAsClient();
    navigate('/client-dashboard');
  };

  const handleQuickDriver = () => {
    loginAsDriver();
    navigate('/driver-dashboard');
  };

  const handleQuickMerchant = () => {
    loginAsMerchant();
    navigate('/merchant-dashboard');
  };

  const handleQuickAdmin = () => {
    loginAsAdmin();
    navigate('/admin-dashboard');
  };

  const handleManualLogin = (e) => {
    e.preventDefault();
    if (username.includes('livreur') || username.includes('driver')) {
      handleQuickDriver();
    } else if (username.includes('marchand') || username.includes('boutique') || username.includes('merchant')) {
      handleQuickMerchant();
    } else if (username.includes('admin')) {
      handleQuickAdmin();
    } else {
      handleQuickClient();
    }
  };

  return (
    <div className="view-container">
      <div className="container" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.5rem 2rem', maxWidth: '660px', width: '100%', boxShadow: 'var(--shadow-float)' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <img src={logoTransparent} alt="O'liv Maroc" style={{ height: '54px', margin: '0 auto 0.75rem', display: 'block' }} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--oliv-black)' }}>Espace de Connexion O'liv</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--oliv-gray-500)', marginTop: '4px' }}>Choisissez votre profil pour accéder directement à votre espace</p>
          </div>

          {/* 4 Profiles */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--oliv-gray-400)', marginBottom: '0.85rem', textAlign: 'center' }}>
              Accès Direct en 1 Clic (4 Profils Disponibles) :
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.85rem' }}>
              {/* Profile 1: Client */}
              <div
                onClick={handleQuickClient}
                style={{ border: '2px solid #059669', borderRadius: 'var(--radius-lg)', padding: '1.15rem 0.85rem', cursor: 'pointer', background: '#ffffff', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 0.65rem', border: '3px solid #059669' }}>
                  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80" alt="Mehdi Alami" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span className="meta-chip" style={{ background: '#ecfdf5', color: '#059669', fontWeight: 800, fontSize: '0.68rem', marginBottom: '4px', display: 'inline-block' }}>
                  <i className="fa-solid fa-user"></i> Client
                </span>
                <h4 style={{ fontWeight: 800, fontSize: '0.95rem', margin: '2px 0', color: 'var(--oliv-black)' }}>Mehdi Alami</h4>
                <p style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)', marginBottom: '0.75rem' }}>Expéditeur • Casa</p>
                <button type="button" className="btn btn-sm btn-black" style={{ width: '100%', fontSize: '0.75rem', padding: '6px 8px', background: '#059669', borderColor: '#059669', fontWeight: 700 }}>
                  Entrer Client
                </button>
              </div>

              {/* Profile 2: Livreur */}
              <div
                onClick={handleQuickDriver}
                style={{ border: '2px solid #18181b', borderRadius: 'var(--radius-lg)', padding: '1.15rem 0.85rem', cursor: 'pointer', background: '#ffffff', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 0.65rem', border: '3px solid #18181b' }}>
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" alt="Youssef B." style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span className="meta-chip" style={{ background: '#f4f4f5', color: '#18181b', fontWeight: 800, fontSize: '0.68rem', marginBottom: '4px', display: 'inline-block' }}>
                  <i className="fa-solid fa-motorcycle"></i> Livreur
                </span>
                <h4 style={{ fontWeight: 800, fontSize: '0.95rem', margin: '2px 0', color: 'var(--oliv-black)' }}>Youssef B.</h4>
                <p style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)', marginBottom: '0.75rem' }}>Kangoo • 142 trips</p>
                <button type="button" className="btn btn-sm btn-black" style={{ width: '100%', fontSize: '0.75rem', padding: '6px 8px', background: '#18181b', borderColor: '#18181b', fontWeight: 700 }}>
                  Entrer Livreur
                </button>
              </div>

              {/* Profile 3: Marchand */}
              <div
                onClick={handleQuickMerchant}
                style={{ border: '2px solid #059669', borderRadius: 'var(--radius-lg)', padding: '1.15rem 0.85rem', cursor: 'pointer', background: '#ffffff', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 0.65rem', border: '3px solid #059669' }}>
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" alt="Anas Tazi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span className="meta-chip" style={{ background: '#ecfdf5', color: '#059669', fontWeight: 800, fontSize: '0.68rem', marginBottom: '4px', display: 'inline-block' }}>
                  <i className="fa-solid fa-store"></i> Marchand
                </span>
                <h4 style={{ fontWeight: 800, fontSize: '0.95rem', margin: '2px 0', color: 'var(--oliv-black)' }}>Anas Tazi</h4>
                <p style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)', marginBottom: '0.75rem' }}>Atlas Craft • COD</p>
                <button type="button" className="btn btn-sm btn-black" style={{ width: '100%', fontSize: '0.75rem', padding: '6px 8px', background: '#059669', borderColor: '#059669', fontWeight: 700 }}>
                  Entrer Marchand
                </button>
              </div>

              {/* Profile 4: Admin */}
              <div
                onClick={handleQuickAdmin}
                style={{ border: '2px solid #0c0c0e', borderRadius: 'var(--radius-lg)', padding: '1.15rem 0.85rem', cursor: 'pointer', background: '#ffffff', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 0.65rem', border: '3px solid #0c0c0e' }}>
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80" alt="Amine B." style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span className="meta-chip" style={{ background: '#fee2e2', color: '#b91c1c', fontWeight: 800, fontSize: '0.68rem', marginBottom: '4px', display: 'inline-block' }}>
                  <i className="fa-solid fa-shield-halved"></i> Admin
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
            <div style={{ flex: 1, height: '1px', background: 'var(--oliv-gray-200)' }}></div>
            <span style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-400)', textTransform: 'uppercase', fontWeight: 700 }}>
              Ou saisissez vos identifiants
            </span>
            <div style={{ flex: 1, height: '1px', background: 'var(--oliv-gray-200)' }}></div>
          </div>

          <form onSubmit={handleManualLogin}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Email ou Téléphone</label>
              <input
                type="text"
                className="form-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="client@oliv.ma ou livreur@oliv.ma"
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Mot de passe</label>
              <input
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-black" style={{ width: '100%', fontSize: '0.95rem', padding: '0.75rem' }}>
              <i className="fa-solid fa-right-to-bracket"></i> Se connecter
            </button>

            <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--oliv-gray-500)' }}>
              Pas encore de compte ?{' '}
              <NavLink to="/register" style={{ color: 'var(--oliv-black)', fontWeight: 800, textDecoration: 'underline' }}>
                S'inscrire
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
