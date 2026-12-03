import { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { Bike, Store, User, UserPlus } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToastActions } from '../hooks/useUI';
import { useI18n } from '../i18n/i18nContextDef';
import { USE_MOCKS, getDefaultAvatar, mapBackendRoleToUi, mapUiRoleToBackend } from '../constants';
import { playNotificationChime } from '../utils/audio';
import logoTransparent from '../assets/logo-transparent.png';

export const RegisterPage = () => {
  const { register, setDemoUser, loading } = useAuth();
  const { showToast } = useToastActions();
  const { t } = useI18n();
  const navigate = useNavigate();

  const [role, setRole] = useState('client'); // 'client' | 'driver' | 'merchant'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+2126');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [vehicle, setVehicle] = useState('Scooter Yamaha NMAX (Rapide)');
  const [cin, setCin] = useState('');
  const [password, setPassword] = useState('');
  const [cguAcceptees, setCguAcceptees] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const routeForRole = (uiRole) => {
    if (uiRole === 'driver') return '/driver-dashboard';
    if (uiRole === 'merchant') return '/merchant-dashboard';
    return '/client-dashboard';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const sanitizedPhone = phone.replace(/\s+/g, '');

    if (USE_MOCKS) {
      const newUser = {
        id: `usr_${Date.now()}`,
        name,
        phone: sanitizedPhone,
        email,
        role,
        city,
        vehicle: role === 'driver' ? vehicle : undefined,
        cin: role === 'driver' ? cin : undefined,
        storeName: role === 'merchant' ? `${name} Boutique` : undefined,
        avatar: getDefaultAvatar(role),
        deliveriesCount: 0,
      };
      setDemoUser(newUser);
      playNotificationChime('success');
      showToast('Bienvenue !', `Votre compte ${name} a été créé avec succès.`, 'success');
      navigate(routeForRole(role));
      return;
    }

    try {
      const response = await register({
        nomComplet: name.trim(),
        telephone: sanitizedPhone,
        email: email.trim() || undefined,
        motDePasse: password,
        role: mapUiRoleToBackend(role),
        cguAcceptees,
      });
      const uiRole = mapBackendRoleToUi(response.role);
      playNotificationChime('success');
      showToast('Bienvenue !', `Votre compte ${response.nomComplet} a été créé avec succès.`, 'success');
      navigate(routeForRole(uiRole), { replace: true });
    } catch (err) {
      const message = err?.message || "Impossible de créer le compte.";
      setErrorMsg(message);
      showToast('Erreur d\'inscription', message, 'warning');
    }
  };

  return (
    <div className="view-container">
      <div className="container" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.5rem 2rem', maxWidth: '520px', width: '100%', boxShadow: 'var(--shadow-float)' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <img src={logoTransparent} alt="O'liv Maroc" style={{ height: '52px', margin: '0 auto 1rem', display: 'block' }} />
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--oliv-black)' }}>{t('auth.registerTitle')}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-500)', marginTop: '4px' }}>{t('auth.registerSubtitle')}</p>
          </div>

          {errorMsg && (
            <div style={{ marginBottom: '1rem', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', fontSize: '0.85rem', fontWeight: 600 }}>
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">{t('auth.roleQuestion')}</label>
              <div className="role-choice-boxes">
                <div className={`role-choice-box ${role === 'client' ? 'selected' : ''}`} onClick={() => setRole('client')}>
                  <User size={20} style={{ margin: '0 auto 6px' }} />
                  <h5>Client (Expéditeur)</h5>
                  <p>J&apos;expédie des colis</p>
                </div>

                <div className={`role-choice-box ${role === 'driver' ? 'selected' : ''}`} onClick={() => setRole('driver')}>
                  <Bike size={20} style={{ margin: '0 auto 6px' }} />
                  <h5>Livreur (Transporteur)</h5>
                  <p>Je livre et je gagne</p>
                </div>

                <div className={`role-choice-box ${role === 'merchant' ? 'selected' : ''}`} onClick={() => setRole('merchant')}>
                  <Store size={20} style={{ margin: '0 auto 6px' }} />
                  <h5>Marchand (Boutique)</h5>
                  <p>E-commerce &amp; COD</p>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t('auth.fullName')} <span className="req">*</span></label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="ex: Mehdi Alami"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t('auth.phone')} <span className="req">*</span></label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+212612345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t('auth.email')} <span className="req">*</span></label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="nom@email.ma"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t('auth.city')} <span className="req">*</span></label>
                <select className="form-select" value={city} onChange={(e) => setCity(e.target.value)}>
                  <option value="Casablanca">Casablanca</option>
                  <option value="Rabat">Rabat</option>
                  <option value="Marrakech">Marrakech</option>
                  <option value="Tanger">Tanger</option>
                  <option value="Fès">Fès</option>
                  <option value="Agadir">Agadir</option>
                </select>
              </div>
            </div>

            {role === 'driver' && (
              <div style={{ background: '#fafaf9', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1rem' }}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Type de véhicule <span className="req">*</span></label>
                    <select className="form-select" value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
                      <option value="Scooter Yamaha NMAX (Rapide)">Scooter / Moto</option>
                      <option value="Kangoo Express (Utilitaire)">Kangoo / Partner</option>
                      <option value="Voiture Citadine">Voiture Citadine</option>
                      <option value="Fourgon Transit (Gros volume)">Fourgon Transit</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Numéro CIN / Pièce d&apos;identité <span className="req">*</span></label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="ex: BK123456"
                      value={cin}
                      onChange={(e) => setCin(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Mot de passe (Minimum 8 caractères) <span className="req">*</span></label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--oliv-gray-500)', marginBottom: '1.25rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={cguAcceptees}
                onChange={(e) => setCguAcceptees(e.target.checked)}
                required
              />
              <span>{t('auth.acceptTerms')}</span>
            </label>

            <button type="submit" disabled={loading} className="btn btn-black" style={{ width: '100%', fontSize: '0.95rem', padding: '0.75rem' }}>
              <UserPlus size={16} /> {loading ? t('common.loading') : t('auth.submitRegister')}
            </button>

            <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--oliv-gray-500)' }}>
              {t('auth.hasAccount')}{' '}
              <NavLink to="/login" style={{ color: 'var(--oliv-black)', fontWeight: 800, textDecoration: 'underline' }}>
                {t('auth.signInLink')}
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
