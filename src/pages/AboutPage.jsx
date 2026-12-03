import { useNavigate } from 'react-router-dom';
import { Banknote, Gavel, Radar, Shield, Star } from 'lucide-react';

export const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="view-container">
      <section style={{ background: 'linear-gradient(180deg, #fafaf9 0%, #ffffff 100%)', padding: '4.5rem 1.5rem 3rem', borderBottom: '1px solid var(--oliv-gray-200)' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Star size={13} /> 1ère Plateforme Collaborative au Maroc
          </span>

          <h1 style={{ fontSize: '2.8rem', fontWeight: 900, letterSpacing: '-0.03em', color: 'var(--oliv-black)', lineHeight: 1.15, marginBottom: '1.25rem' }}>
            Tout. Partout. Pour vous.<br />
            <span style={{ fontWeight: 400, color: 'var(--oliv-gray-600)', fontSize: '2rem' }}>L&apos;histoire et la vision d&apos;O&apos;liv Maroc</span>
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--oliv-gray-600)', lineHeight: 1.7, maxWidth: '780px', margin: '0 auto' }}>
            O&apos;liv Maroc est née d&apos;un constat simple : transporter un colis entre villes marocaines ou dans nos métropoles était trop rigide, souvent trop cher et manquait de traçabilité. Nous réinventons la livraison en connectant directement les expéditeurs et les transporteurs indépendants.
          </p>
        </div>
      </section>

      <section className="container" style={{ padding: '4.5rem 1.5rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--oliv-gray-500)' }}>
            Notre Engagement
          </span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--oliv-black)', marginTop: '0.35rem' }}>
            Les 4 Piliers Fondamentaux d&apos;O&apos;liv
          </h2>
          <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
            Une solution taillée sur mesure pour les réalités et les besoins des Marocains.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 1.75rem', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#ecfdf5', color: '#047857', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <Banknote size={24} />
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

          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 1.75rem', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#f4f4f5', color: '#18181b', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <Radar size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.65rem' }}>
              Suivi GPS Live en Temps Réel
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--oliv-gray-600)', lineHeight: 1.6 }}>
              Transparence totale. Dès que le colis est en route, le client et le destinataire visualisent le déplacement précis du transporteur sur la carte, sa vitesse et son heure exacte d&apos;arrivée.
            </p>
            <span className="meta-chip" style={{ marginTop: '1.25rem', background: '#f4f4f5', color: '#18181b', fontWeight: 700 }}>
              Carte interactive 24/7
            </span>
          </div>

          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 1.75rem', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#fafaf9', color: 'var(--oliv-black)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', border: '1px solid var(--oliv-gray-200)' }}>
              <Gavel size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.65rem' }}>
              Les Livreurs Proposent leur Prix
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--oliv-gray-600)', lineHeight: 1.6 }}>
              Le client poste son annonce, les livreurs certifiés proposent leurs tarifs en Dirhams (DH). Le client compare les avis, les véhicules, négocie par chat et valide l&apos;offre idéale.
            </p>
            <span className="meta-chip" style={{ marginTop: '1.25rem', background: '#fafaf9', fontWeight: 700 }}>
              Concurrence saine &amp; juste
            </span>
          </div>

          <div style={{ background: 'white', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-xl)', padding: '2.25rem 1.75rem', boxShadow: 'var(--shadow-soft)' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '14px', background: '#fdf2f8', color: '#be185d', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <Shield size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--oliv-black)', marginBottom: '0.65rem' }}>
              Sécurité Certifiée &amp; Code OTP
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--oliv-gray-600)', lineHeight: 1.6 }}>
              Chaque coursier est vérifié (CIN marocaine, permis, véhicule). La course ne peut être clôturée qu&apos;en saisissant le code secret à 4 chiffres détenu par le destinataire.
            </p>
            <span className="meta-chip" style={{ marginTop: '1.25rem', background: '#fdf2f8', color: '#be185d', fontWeight: 700 }}>
              Protection anti-fraude
            </span>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <button type="button" className="btn btn-lg btn-black" onClick={() => navigate('/annonces')}>
            Explorer les annonces en cours
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
