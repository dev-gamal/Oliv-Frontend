import React from 'react';
import { useNavigate } from 'react-router-dom';

export const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="view-container">
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(180deg, #fafaf9 0%, #ffffff 100%)', padding: '4.5rem 1.5rem 3rem', borderBottom: '1px solid var(--oliv-gray-200)' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, marginBottom: '1rem', display: 'inline-flex' }}>
            <i className="fa-solid fa-star" style={{ marginRight: '6px' }}></i> 1ère Plateforme Collaborative au Maroc
          </span>

          <h1 style={{ fontSize: '2.8rem', fontWeight: 900, letterSpacing: '-0.03em', color: 'var(--oliv-black)', lineHeight: 1.15, marginBottom: '1.25rem' }}>
            Tout. Partout. Pour vous.<br />
            <span style={{ fontWeight: 400, color: 'var(--oliv-gray-600)', fontSize: '2rem' }}>L'histoire et la vision d'O'liv Maroc</span>
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--oliv-gray-600)', lineHeight: 1.7, maxWidth: '780px', margin: '0 auto' }}>
            O'liv Maroc est née d'un constat simple : transporter un colis entre villes marocaines ou dans nos métropoles était trop rigide, souvent trop cher et manquait de traçabilité. Nous réinventons la livraison en connectant directement les expéditeurs et les transporteurs indépendants.
          </p>
        </div>
      </section>

      {/* 4 Pillars */}
      <section className="container" style={{ padding: '4.5rem 1.5rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--oliv-gray-500)' }}>
            Notre Engagement
          </span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--oliv-black)', marginTop: '0.35rem' }}>
            Les 4 Piliers Fondamentaux d'O'liv
          </h2>
          <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
            Une solution taillée sur mesure pour les réalités et les besoins des Marocains.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
          {/* Pillar 1 */}
          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 1.75rem', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#ecfdf5', color: '#047857', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1.25rem' }}>
              <i className="fa-solid fa-money-bill-wave"></i>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.65rem' }}>
              Paiement 100% Cash en Main Propre
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--oliv-gray-600)', lineHeight: 1.6 }}>
              Aucun intermédiaire bancaire ni rétention de fonds. Le client remet le montant convenu directement en espèces dans la main du livreur à la porte lors de la remise du colis.
            </p>
            <span className="meta-chip" style={{ marginTop: '1.25rem', background: '#fafaf9', fontWeight: 700 }}>
              Zéro commission bloquée
            </span>
          </div>

          {/* Pillar 2 */}
          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 1.75rem', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#f4f4f5', color: '#18181b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1.25rem' }}>
              <i className="fa-solid fa-satellite-dish"></i>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.65rem' }}>
              Suivi GPS Live en Temps Réel
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--oliv-gray-600)', lineHeight: 1.6 }}>
              Transparence totale. Dès que le colis est en route, le client et le destinataire visualisent le déplacement précis du transporteur sur la carte, sa vitesse et son heure exacte d'arrivée.
            </p>
            <span className="meta-chip" style={{ marginTop: '1.25rem', background: '#f4f4f5', color: '#18181b', fontWeight: 700 }}>
              Carte interactive 24/7
            </span>
          </div>

          {/* Pillar 3 */}
          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 1.75rem', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#fafaf9', color: 'var(--oliv-black)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1.25rem', border: '1px solid var(--oliv-gray-200)' }}>
              <i className="fa-solid fa-gavel"></i>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.65rem' }}>
              Les Livreurs Proposent leur Prix
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--oliv-gray-600)', lineHeight: 1.6 }}>
              Le client poste son annonce, les livreurs certifiés proposent leurs tarifs en Dirhams (DH). Le client compare les avis, les véhicules, négocie par chat et valide l'offre idéale.
            </p>
            <span className="meta-chip" style={{ marginTop: '1.25rem', background: '#fafaf9', fontWeight: 700 }}>
              Concurrence saine & juste
            </span>
          </div>

          {/* Pillar 4 */}
          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 1.75rem', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#fdf2f8', color: '#be185d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1.25rem' }}>
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.65rem' }}>
              Sécurité Certifiée & Code OTP
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--oliv-gray-600)', lineHeight: 1.6 }}>
              Chaque coursier est vérifié (CIN marocaine, permis, véhicule). La course ne peut être clôturée qu'en saisissant le code secret à 4 chiffres détenu par le destinataire.
            </p>
            <span className="meta-chip" style={{ marginTop: '1.25rem', background: '#fdf2f8', color: '#be185d', fontWeight: 700 }}>
              Validation physique sécurisée
            </span>
          </div>
        </div>
      </section>

      {/* Guide des Volumes (7ajm dyal l-colis) */}
      <section style={{ background: '#fafaf9', borderTop: '1px solid var(--oliv-gray-200)', borderBottom: '1px solid var(--oliv-gray-200)', padding: '4.5rem 1.5rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem' }}>
            <span className="meta-chip" style={{ background: 'white', color: 'var(--oliv-black)', fontWeight: 800, marginBottom: '0.5rem', border: '1px solid var(--oliv-gray-200)' }}>
              <i className="fa-solid fa-box-archive"></i> Classification Standard
            </span>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--oliv-black)' }}>
              Quel volume pour votre colis ? (7ajm)
            </h2>
            <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
              4 tailles standardisées pour calculer le prix juste et choisir le bon transporteur.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '1.75rem', border: '1px solid var(--oliv-gray-200)' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>✉️</div>
              <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Petit (&lt; 1 kg)</h4>
              <div style={{ fontSize: '0.75rem', color: 'var(--oliv-accent-dark)', fontWeight: 700, marginBottom: '0.75rem' }}>Scooter / Moto rapide</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-600)', lineHeight: 1.5 }}>Passeports, documents juridiques, clés, smartphones, lunettes, médicaments urgents.</p>
              <div style={{ marginTop: '1rem', fontSize: '0.82rem', fontWeight: 800, color: 'var(--oliv-black)' }}>35 à 60 DH suggérés</div>
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '1.75rem', border: '1px solid var(--oliv-gray-200)' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>📦</div>
              <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Moyen (1 à 5 kg)</h4>
              <div style={{ fontSize: '0.75rem', color: '#059669', fontWeight: 700, marginBottom: '0.75rem' }}>Scooter ou Voiture</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-600)', lineHeight: 1.5 }}>PC portables, boîtes à chaussures, vêtements, coffrets terroir (Argan, dattes, safran).</p>
              <div style={{ marginTop: '1rem', fontSize: '0.82rem', fontWeight: 800, color: 'var(--oliv-black)' }}>60 à 120 DH suggérés</div>
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '1.75rem', border: '1px solid var(--oliv-gray-200)' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>🧰</div>
              <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Grand (5 à 15 kg)</h4>
              <div style={{ fontSize: '0.75rem', color: '#18181b', fontWeight: 700, marginBottom: '0.75rem' }}>Kangoo / Dacia Dokker</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-600)', lineHeight: 1.5 }}>Valises, gros cartons, artisanat, sacs de sport, petit électroménager, pièces auto.</p>
              <div style={{ marginTop: '1rem', fontSize: '0.82rem', fontWeight: 800, color: 'var(--oliv-black)' }}>120 à 250 DH suggérés</div>
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '1.75rem', border: '1px solid var(--oliv-gray-200)' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>🛋️</div>
              <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Très Grand / Volumineux (+15 kg)</h4>
              <div style={{ fontSize: '0.75rem', color: '#0c0c0e', fontWeight: 700, marginBottom: '0.75rem' }}>Fourgon Transit</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-600)', lineHeight: 1.5 }}>Meubles, tables sculptées, grands tapis Beni Ouarain, vélos, équipement professionnel.</p>
              <div style={{ marginTop: '1rem', fontSize: '0.82rem', fontWeight: 800, color: 'var(--oliv-black)' }}>250 à 650 DH suggérés</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats counter */}
      <section className="container" style={{ padding: '4.5rem 1.5rem' }}>
        <div style={{ background: 'var(--oliv-black)', color: 'white', borderRadius: 'var(--radius-2xl)', padding: '3.5rem 2rem', textAlign: 'center' }}>
          <span className="meta-chip" style={{ background: 'rgba(255,255,255,0.12)', color: 'white', fontWeight: 700, marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.2)' }}>
            Impact & Couverture Nationale
          </span>

          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '2.5rem' }}>
            O'liv Maroc en Quelques Chiffres
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div>
              <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#34d399' }}>16+</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '4px' }}>Grandes Villes Connectées</div>
              <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '4px' }}>De Tanger à Agadir, d'Oujda à El Jadida</p>
            </div>

            <div>
              <div style={{ fontSize: '2.8rem', fontWeight: 900, color: 'white' }}>1,850+</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '4px' }}>Colis Livrés en Main Propre</div>
              <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '4px' }}>Avec validation par code OTP secret</p>
            </div>

            <div>
              <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#059669' }}>99.2%</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '4px' }}>Taux de Ponctualité</div>
              <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '4px' }}>Respect strict des délais annoncés</p>
            </div>

            <div>
              <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#059669' }}>4.9 / 5</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '4px' }}>Note Moyenne Clients</div>
              <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '4px' }}>Basée sur plus de 1,200 avis certifiés</p>
            </div>
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-lg btn-white"
              onClick={() => navigate('/annonces')}
              style={{ background: 'white', color: 'var(--oliv-black)', fontWeight: 800, borderRadius: '9999px' }}
            >
              <i className="fa-solid fa-boxes-stacked"></i> Voir les annonces
            </button>
            <button
              type="button"
              className="btn btn-lg btn-outline"
              onClick={() => navigate('/contact')}
              style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white', borderRadius: '9999px' }}
            >
              <i className="fa-solid fa-headset"></i> Nous contacter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
