import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Banknote,
  Bike,
  Boxes,
  Check,
  MailOpen,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Plus,
  Radar,
  RotateCcw,
  Route,
  Search,
  Send,
  SlidersHorizontal,
  Star,
  Store,
  Truck,
  Zap,
} from 'lucide-react';
import { useDeliveries } from '../hooks/useDeliveries';
import { useFilters } from '../hooks/useFilters';
import { useModals } from '../hooks/useUI';
import { getDefaultAvatar } from '../constants';
import DeliveryCard from '../components/delivery/DeliveryCard';

export const HomePage = () => {
  const { deliveries, openCreateModal } = useDeliveries();
  const { setSearchQuery } = useFilters();
  const { openGpsTracking } = useModals();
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

            <form onSubmit={handleSearchSubmit} className="hero-search-box">
              <Search size={16} color="var(--oliv-gray-400)" />
              <input
                type="text"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Rechercher une ville, un trajet (ex: Casablanca vers Rabat...)"
              />
              <button type="submit" className="btn btn-sm btn-black">
                <ArrowRight size={15} />
              </button>
            </form>

            <div className="express-categories-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))' }}>
              <div className="express-cat-card" onClick={() => openCreateModal('medium')} style={{ cursor: 'pointer' }}>
                <div className="express-cat-icon"><Package size={18} /></div>
                <div className="express-cat-info">
                  <h5>Colis</h5>
                  <p>Standard &amp; objets</p>
                </div>
              </div>

              <div className="express-cat-card" onClick={() => openCreateModal('small')} style={{ cursor: 'pointer' }}>
                <div className="express-cat-icon"><MailOpen size={18} /></div>
                <div className="express-cat-info">
                  <h5>Documents</h5>
                  <p>Plis &amp; OTP secret</p>
                </div>
              </div>

              <div className="express-cat-card" onClick={() => openCreateModal('medium')} style={{ cursor: 'pointer' }}>
                <div className="express-cat-icon"><Store size={18} /></div>
                <div className="express-cat-info">
                  <h5>Commerçant</h5>
                  <p>Boutique &amp; resto</p>
                </div>
              </div>

              <div className="express-cat-card" onClick={() => openCreateModal('medium')} style={{ cursor: 'pointer' }}>
                <div className="express-cat-icon"><RotateCcw size={18} /></div>
                <div className="express-cat-info">
                  <h5>Retour</h5>
                  <p>Échange &amp; SAV</p>
                </div>
              </div>
            </div>

            <div className="hero-cta-btns" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-lg btn-black" onClick={() => openCreateModal('medium')}>
                <Send size={16} /> Publier un colis
              </button>

              <button type="button" className="btn btn-lg btn-outline" onClick={() => navigate('/annonces')}>
                <Search size={16} /> Rechercher &amp; Filtrer
              </button>
            </div>
          </div>

          <div className="phone-mockup-wrapper">
            <div className="floating-card-track" onClick={() => featuredDeliveries[0] && openGpsTracking(featuredDeliveries[0].id)} style={{ cursor: 'pointer' }}>
              <Truck size={22} color="var(--oliv-black)" />
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--oliv-black)' }}>Livraison en cours</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--oliv-gray-500)' }}>
                  <span style={{ color: '#059669', fontWeight: 700 }}>● Live GPS</span> • Arrivée : 12 min
                </div>
              </div>
            </div>

            <div className="floating-card-pay" style={{ background: '#0c0c0e', border: '1px solid rgba(255,255,255,0.15)' }}>
              <Banknote size={22} color="#34d399" />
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
                    <span style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-500)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={12} color="#059669" /> Casablanca
                    </span>
                    <div className="phone-brand-title">O&apos;liv Express</div>
                  </div>
                  <span className="service-badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Radar size={11} /> LIVE
                  </span>
                </div>

                <div
                  className="phone-screen-map"
                  onClick={() => featuredDeliveries[0] && openGpsTracking(featuredDeliveries[0].id)}
                  style={{ cursor: 'pointer' }}
                  title="Ouvrir le suivi GPS"
                >
                  <div className="mock-courier-pill">
                    <span className="dot"></span>
                    <Bike size={12} /> Youssef B. • 82 km/h
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(4px)', padding: '6px 10px', borderRadius: '10px', fontSize: '0.65rem', fontWeight: 700, color: 'var(--oliv-black)', border: '1px solid rgba(0,0,0,0.06)', width: 'fit-content', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Route size={12} color="#059669" /> Autoroute A1 Casa ➔ Rabat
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
                      <img src={getDefaultAvatar('driver')} alt="Youssef" />
                      <div>
                        <h6>Youssef Bennani</h6>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Star size={11} color="#059669" fill="#059669" /> 4.9 • Moto N° 4587
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button type="button" className="btn btn-sm btn-outline" style={{ padding: '4px 8px' }} onClick={() => featuredDeliveries[0] && openGpsTracking(featuredDeliveries[0].id)}>
                        <Phone size={12} />
                      </button>
                      <button type="button" className="btn btn-sm btn-outline" style={{ padding: '4px 8px', color: '#059669' }} onClick={() => featuredDeliveries[0] && openGpsTracking(featuredDeliveries[0].id)}>
                        <MessageCircle size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="phone-stepper">
                    <div className="step-item active">
                      <div className="step-circle"><Check size={12} /></div>
                      <span>Préparée</span>
                    </div>
                    <div className="step-item active">
                      <div className="step-circle"><Bike size={12} /></div>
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

      <section className="container" style={{ padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--oliv-gray-500)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Fonctionnement Simple &amp; Sûr
          </span>
          <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--oliv-black)', marginTop: '0.25rem' }}>
            La plateforme collaborative de livraison au Maroc
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {[
            {
              num: 1,
              title: 'Départ, Arrivée & Taille',
              desc: 'Le client publie son colis en spécifiant le départ, la destination exacte et le volume (Petit, Moyen, Grand, Volumineux).',
            },
            {
              num: 2,
              title: 'Les Livreurs Proposent leur Prix',
              desc: "Les livreurs actifs soumettent leurs tarifs en Dirhams (DH). Le client compare les devis, véhicules et notes avant d'accepter.",
            },
            {
              num: 3,
              title: 'Suivi GPS en Direct',
              desc: "Le client suit son colis sur la carte GPS interactive en temps réel avec la vitesse, l'ETA et la position du transporteur.",
            },
            {
              num: 4,
              title: 'Code OTP de Remise Sécurisée',
              desc: "Le livreur ne valide et n'encaisse la course qu'en recevant le code secret à 4 chiffres lors de la remise en main propre.",
            },
          ].map((step) => (
            <div key={step.num} style={{ background: 'white', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--oliv-gray-200)', boxShadow: 'var(--shadow-soft)' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--oliv-black)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem' }}>
                {step.num}
              </div>
              <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.5rem' }}>{step.title}</h4>
              <p style={{ fontSize: '0.86rem', color: 'var(--oliv-gray-500)', lineHeight: 1.55 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ padding: '1rem 1.5rem 5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, marginBottom: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Zap size={13} /> Bourse des Colis en Direct au Maroc
            </span>
            <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--oliv-black)', letterSpacing: '-0.02em' }}>
              Dernières Expéditions &amp; Opportunités
            </h3>
            <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.9rem', marginTop: '4px' }}>
              Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir, Oujda... Suivez en direct ou proposez un tarif
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/annonces')}>
              <SlidersHorizontal size={15} /> Recherche &amp; Filtres ({deliveries.length} Colis)
            </button>
            <button type="button" className="btn btn-black" onClick={() => openCreateModal('medium')}>
              <Plus size={15} /> Publier un colis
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
            <Boxes size={17} /> Explorer la Bourse Complète des {deliveries.length} Colis
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
