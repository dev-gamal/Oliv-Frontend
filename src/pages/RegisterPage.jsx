import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import logoTransparent from '../assets/logo-transparent.png';

export const RegisterPage = () => {
  const { setCurrentUser, showToast } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState('client'); // 'client' | 'driver' | 'merchant'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+212 6 ');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [vehicle, setVehicle] = useState('Scooter Yamaha NMAX (Rapide)');
  const [cin, setCin] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    let avatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';
    let targetRoute = '/client-dashboard';

    if (role === 'driver') {
      avatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
      targetRoute = '/driver-dashboard';
    } else if (role === 'merchant') {
      avatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80';
      targetRoute = '/merchant-dashboard';
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      name,
      phone,
      email,
      role,
      city,
      vehicle: role === 'driver' ? vehicle : undefined,
      cin: role === 'driver' ? cin : undefined,
      storeName: role === 'merchant' ? `${name} Boutique` : undefined,
      avatar,
      deliveriesCount: 0
    };

    setCurrentUser(newUser);
    showToast('Bienvenue !', `Votre compte ${name} a été créé avec succès.`, 'success');
    navigate(targetRoute);
  };

  return (
    <div className="view-container">
      <div className="container" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.5rem 2rem', maxWidth: '520px', width: '100%', boxShadow: 'var(--shadow-float)' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <img src={logoTransparent} alt="O'liv Maroc" style={{ height: '52px', margin: '0 auto 1rem', display: 'block' }} />
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--oliv-black)' }}>Créer votre compte O'liv</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-500)', marginTop: '4px' }}>Rejoignez la 1ère plateforme de livraison collaborative</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Account Type Selection */}
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Vous souhaitez vous inscrire en tant que :</label>
              <div className="role-choice-boxes">
                <div
                  className={`role-choice-box ${role === 'client' ? 'selected' : ''}`}
                  onClick={() => setRole('client')}
                >
                  <i className="fa-solid fa-user"></i>
                  <h5>Client (Expéditeur)</h5>
                  <p>J'expédie des colis</p>
                </div>

                <div
                  className={`role-choice-box ${role === 'driver' ? 'selected' : ''}`}
                  onClick={() => setRole('driver')}
                >
                  <i className="fa-solid fa-motorcycle"></i>
                  <h5>Livreur (Transporteur)</h5>
                  <p>Je livre et je gagne</p>
                </div>

                <div
                  className={`role-choice-box ${role === 'merchant' ? 'selected' : ''}`}
                  onClick={() => setRole('merchant')}
                >
                  <i className="fa-solid fa-store"></i>
                  <h5>Marchand (Boutique)</h5>
                  <p>E-commerce & COD</p>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nom complet <span className="req">*</span></label>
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
                <label className="form-label">Téléphone (+212) <span className="req">*</span></label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+212 6 XX XX XX XX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Adresse Email <span className="req">*</span></label>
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
                <label className="form-label">Ville de résidence <span className="req">*</span></label>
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

            {/* Extra driver fields */}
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
                    <label className="form-label">Numéro CIN / Pièce d'identité <span className="req">*</span></label>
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

            <div className="form-group" style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Mot de passe (Minimum 6 caractères) <span className="req">*</span></label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-black" style={{ width: '100%', fontSize: '0.95rem', padding: '0.75rem' }}>
              <i className="fa-solid fa-user-plus"></i> Créer mon compte
            </button>

            <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--oliv-gray-500)' }}>
              Vous avez déjà un compte ?{' '}
              <NavLink to="/login" style={{ color: 'var(--oliv-black)', fontWeight: 800, textDecoration: 'underline' }}>
                Se connecter
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
