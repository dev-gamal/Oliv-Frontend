import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DeliveryCard from '../components/delivery/DeliveryCard';

export const HomePage = () => {
  const { deliveries, openCreateModal, openGpsTracking, setSearchQuery } = useApp();
  const navigate = useNavigate();
  const [quickSearch, setQuickSearch] = useState('');

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    setSearchQuery(quickSearch);
    navigate('/annonces');
  };

  const featuredDeliveries = deliveries.slice(0, 6);

  return (
    <div className="view-container active">
      {/* Hero Showcase */}
      <section className="hero-showcase">
        <div className="container hero-showcase-grid">
          <div className="hero-text-content">
            <div className="hero-tag">
              <span></span> Plateforme de Logistique à la Demande • v3.0 Maroc
            </div>

            <h1 className="hero-headline">
              Mise en relation directe <br />
              <span className="serif-text">Expéditeurs ↔ Livreurs</span>
            </h1>

            <p className="hero-description">
              Expédiez un <strong>colis</strong>, un <strong>document confidentiel</strong> ou vos <strong>commandes commerçants</strong> en quelques minutes. <strong>Tarification kilométrique transparente</strong>, zéro frais caché, matching rapide et <strong>remise sécurisée avec code OTP</strong>.
            </p>

            {/* Quick search bar */}
            <form onSubmit={handleSearchSubmit} className="hero-search-box">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Rechercher une ville, un trajet (ex: Casablanca vers Rabat...)"
              />
              <button type="submit" className="btn btn-sm btn-black">
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </form>

            {/* 4 Types de Demande v3.0 (Section 5) */}
            <div className="express-categories-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))' }}>
              <div className="express-cat-card" onClick={() => openCreateModal('medium')} style={{ cursor: 'pointer' }}>
                <div className="express-cat-icon"><i className="fa-solid fa-box"></i></div>
                <div className="express-cat-info">
                  <h5>Colis</h5>
                  <p>Standard & objets</p>
                </div>
              </div>

              <div className="express-cat-card" onClick={() => openCreateModal('small')} style={{ cursor: 'pointer' }}>
                <div className="express-cat-icon"><i className="fa-solid fa-envelope-open-text"></i></div>
                <div className="express-cat-info">
                  <h5>Documents</h5>
                  <p>Plis & OTP secret</p>
                </div>
              </div>

              <div className="express-cat-card" onClick={() => openCreateModal('medium')} style={{ cursor: 'pointer' }}>
                <div className="express-cat-icon"><i className="fa-solid fa-store"></i></div>
                <div className="express-cat-info">
                  <h5>Commerçant</h5>
                  <p>Boutique & resto</p>
                </div>
              </div>

              <div className="express-cat-card" onClick={() => openCreateModal('medium')} style={{ cursor: 'pointer' }}>
                <div className="express-cat-icon"><i className="fa-solid fa-arrow-rotate-left"></i></div>
                <div className="express-cat-info">
                  <h5>Retour</h5>
                  <p>Échange & SAV</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hero-cta-btns" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-lg btn-black" onClick={() => openCreateModal('medium')}>
                <i className="fa-solid fa-paper-plane"></i> Publier un colis
              </button>

              <button type="button" className="btn btn-lg btn-outline" onClick={() => navigate('/annonces')}>
                <i className="fa-solid fa-magnifying-glass"></i> Rechercher & Filtrer
              </button>
            </div>
          </div>

          {/* Phone Mockup Frame */}
          <div className="phone-mockup-wrapper">
            <div className="floating-card-track" onClick={() => openGpsTracking('col_101')} style={{ cursor: 'pointer' }}>
              <i className="fa-solid fa-truck-fast" style={{ fontSize: '1.4rem', color: 'var(--oliv-black)' }}></i>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--oliv-black)' }}>Livraison en cours</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--oliv-gray-500)' }}>
                  <span style={{ color: '#059669', fontWeight: 700 }}>● Live GPS</span> • Arrivée : 12 min
                </div>
              </div>
            </div>

            <div className="floating-card-pay" style={{ background: '#0c0c0e', border: '1px solid rgba(255,255,255,0.15)' }}>
              <i className="fa-solid fa-money-bill-wave" style={{ fontSize: '1.4rem', color: '#34d399' }}></i>
              <div>
                <h5 style={{ color: '#a1a1aa', fontSize: '0.68rem' }}>Règlement Livreur</h5>
                <p style={{ color: '#34d399', fontWeight: 800, fontSize: '1.05rem' }}>Cash Direct</p>
              </div>
            </div>

            <div className="phone-mockup-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="phone-screen-header">
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)' }}>
                      <i className="fa-solid fa-location-dot" style={{ color: '#059669' }}></i> Casablanca
                    </span>
                    <div className="phone-brand-title">O'liv Express</div>
                  </div>
                  <span className="service-badge-pill"><i className="fa-solid fa-satellite"></i> LIVE</span>
                </div>

                <div className="phone-screen-map" onClick={() => openGpsTracking('col_101')} style={{ cursor: 'pointer' }} title="Ouvrir le suivi GPS">
                  <div className="mock-courier-pill">
                    <span className="dot"></span>
                    <i className="fa-solid fa-motorcycle"></i> Youssef B. • 82 km/h
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(4px)', padding: '6px 10px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: 700, color: 'var(--oliv-black)', border: '1px solid rgba(0,0,0,0.06)', width: 'fit-content' }}>
                    <i className="fa-solid fa-route" style={{ color: '#059669' }}></i> Autoroute A1 Casa ➔ Rabat
                  </div>
                </div>

                <div className="phone-screen-footer-card">
                  <div className="live-order-badge">
                    <div>
                      <h6>Votre colis est en route</h6>
                      <p>Arrivée estimée : 12 min</p>
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--oliv-black)' }}>110 DH</span>
                  </div>

                  <div className="phone-driver-mini">
                    <div className="driver-avatar-text">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" alt="Youssef" />
                      <div>
                        <h6>Youssef Bennani</h6>
                        <p><i className="fa-solid fa-star" style={{ color: '#059669' }}></i> 4.9 • Moto N° 4587</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button type="button" className="btn btn-sm btn-outline" style={{ padding: '4px 8px' }} onClick={() => openGpsTracking('col_101')}>
                        <i className="fa-solid fa-phone"></i>
                      </button>
                      <button type="button" className="btn btn-sm btn-outline" style={{ padding: '4px 8px', color: '#059669' }} onClick={() => openGpsTracking('col_101')}>
                        <i className="fa-brands fa-whatsapp"></i>
                      </button>
                    </div>
                  </div>

                  <div className="phone-stepper">
                    <div className="step-item active">
                      <div className="step-circle"><i className="fa-solid fa-check"></i></div>
                      <span>Préparée</span>
                    </div>
                    <div className="step-item active">
                      <div className="step-circle"><i className="fa-solid fa-motorcycle"></i></div>
                      <span>En route</span>
                    </div>
                    <div className="step-item">
                      <div className="step-circle">3</div>
                      <span>Livrée</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process & Guarantees Section */}
      <section className="container" style={{ padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--oliv-gray-500)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Fonctionnement Simple & Sûr
          </span>
          <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--oliv-black)', marginTop: '0.25rem' }}>
            La plateforme collaborative de livraison au Maroc
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          <div style={{ background: 'white', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--oliv-gray-200)', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--oliv-black)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem' }}>
              1
            </div>
            <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>Départ, Arrivée & Taille</h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--oliv-gray-500)', lineHeight: 1.55 }}>
              Le client publie son colis en spécifiant le départ, la destination exacte et le volume (Petit, Moyen, Grand, Volumineux).
            </p>
          </div>

          <div style={{ background: 'white', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--oliv-gray-200)', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--oliv-black)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem' }}>
              2
            </div>
            <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>Les Livreurs Proposent leur Prix</h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--oliv-gray-500)', lineHeight: 1.55 }}>
              Les livreurs actifs soumettent leurs tarifs en Dirhams (DH). Le client compare les devis, véhicules et notes avant d'accepter.
            </p>
          </div>

          <div style={{ background: 'white', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--oliv-gray-200)', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--oliv-black)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem' }}>
              3
            </div>
            <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>Suivi GPS en Direct</h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--oliv-gray-500)', lineHeight: 1.55 }}>
              Le client suit son colis sur la carte GPS interactive en temps réel avec la vitesse, l'ETA et la position du transporteur.
            </p>
          </div>

          <div style={{ background: 'white', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--oliv-gray-200)', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--oliv-black)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem' }}>
              4
            </div>
            <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>Code OTP de Remise Sécurisée</h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--oliv-gray-500)', lineHeight: 1.55 }}>
              Le livreur ne valide et n'encaisse la course qu'en recevant le code secret à 4 chiffres lors de la remise en main propre.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Colis Showcase */}
      <section className="container" style={{ padding: '1rem 1.5rem 5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, marginBottom: '0.5rem', display: 'inline-flex' }}>
              <i className="fa-solid fa-bolt" style={{ marginRight: '6px' }}></i> Bourse des Colis en Direct au Maroc
            </span>
            <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--oliv-black)', letterSpacing: '-0.02em' }}>
              Dernières Expéditions & Opportunités
            </h3>
            <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.9rem', marginTop: '4px' }}>
              Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir, Oujda... Suivez en direct ou proposez un tarif
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/annonces')}>
              <i className="fa-solid fa-sliders"></i> Recherche & Filtres ({deliveries.length} Colis)
            </button>
            <button type="button" className="btn btn-black" onClick={() => openCreateModal('medium')}>
              <i className="fa-solid fa-plus"></i> Publier un colis
            </button>
          </div>
        </div>

        <div className="feed-grid" id="homeRecentColisGrid">
          {featuredDeliveries.map((deliv) => (
            <DeliveryCard key={deliv.id} delivery={deliv} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <button
            type="button"
            className="btn btn-lg btn-black"
            onClick={() => navigate('/annonces')}
            style={{ padding: '0.9rem 2.2rem', fontSize: '0.95rem', borderRadius: '9999px' }}
          >
            <i className="fa-solid fa-boxes-stacked"></i> Explorer la Bourse Complète des {deliveries.length} Colis
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
