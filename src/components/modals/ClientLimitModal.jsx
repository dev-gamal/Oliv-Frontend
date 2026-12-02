import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

export const ClientLimitModal = () => {
  const { modalState, closeAllModals, openGpsTracking, loginAsMerchant } = useApp();
  const navigate = useNavigate();

  if (!modalState.clientLimit) return null;

  const shipment = modalState.limitShipment;
  if (!shipment) return null;

  const handleTrackOrView = () => {
    closeAllModals();
    if (shipment.status === 'in_transit') {
      openGpsTracking(shipment.id);
    } else {
      navigate('/client-dashboard');
    }
  };

  const handleUpgradeMerchant = () => {
    closeAllModals();
    loginAsMerchant();
    navigate('/merchant-dashboard');
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
      <div className="modal-container" style={{ maxWidth: '520px', textAlign: 'center', borderTop: '5px solid #dc2626', padding: '2.25rem 2rem' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#fee2e2',
            color: '#dc2626',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.75rem',
            margin: '0 auto 1.2rem',
            boxShadow: '0 4px 14px rgba(217, 119, 6, 0.2)'
          }}
        >
          <i className="fa-solid fa-lock"></i>
        </div>

        <span
          className="meta-chip"
          style={{
            background: '#fee2e2',
            color: '#b91c1c',
            fontWeight: 800,
            fontSize: '0.75rem',
            marginBottom: '10px',
            display: 'inline-block',
            border: '1px solid #fca5a5'
          }}
        >
          <i className="fa-solid fa-triangle-exclamation"></i> RÈGLE COMPTE CLIENT PARTICULIER
        </span>

        <h3 style={{ fontWeight: 800, fontSize: '1.35rem', color: 'var(--oliv-black)', marginBottom: '0.6rem' }}>
          1 Seule Publication Active à la Fois
        </h3>

        <p style={{ fontSize: '0.88rem', color: 'var(--oliv-gray-600)', lineHeight: '1.55', marginBottom: '1.35rem' }}>
          En tant que <strong>Client Particulier</strong>, vous pouvez publier <strong>1 seul colis à la fois</strong>. Vous devez attendre que votre colis actif actuel soit marqué <strong>« Livré avec succès »</strong> avant de pouvoir publier une nouvelle demande.
        </p>

        {/* Active Delivery Card Mini */}
        <div style={{ background: '#f8fafc', border: '1px solid var(--oliv-gray-200)', borderRadius: 'var(--radius-lg)', padding: '1.1rem', textAlign: 'left', marginBottom: '1.35rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontWeight: 900, fontSize: '0.95rem', color: 'var(--oliv-black)' }}>
              #{shipment.trackingNumber}
            </span>
            <span className={`status-badge ${shipment.status}`} style={{ fontSize: '0.72rem', padding: '3px 9px' }}>
              {shipment.status === 'in_transit' ? "En cours d'acheminement" : "En attente d'offres"}
            </span>
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--oliv-black)', marginBottom: '2px' }}>
            {shipment.originCity} ➔ {shipment.destCity} ({shipment.packageTitle || 'Colis Express'})
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--oliv-gray-500)' }}>
            {shipment.status === 'in_transit'
              ? 'Livreur en route • Suivi GPS en direct disponible'
              : "En attente de proposition d'un livreur"}
          </div>
        </div>

        {/* Marchand Pro Promo */}
        <div style={{ background: '#f4f4f5', border: '1.5px dashed #e4e4e7', borderRadius: 'var(--radius-lg)', padding: '1rem', marginBottom: '1.5rem', textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#0c0c0e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0 }}>
              <i className="fa-solid fa-store"></i>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#18181b' }}>
                Vous avez plusieurs commandes ou colis à expédier ?
              </div>
              <div style={{ fontSize: '0.76rem', color: '#71717a', marginTop: '2px' }}>
                Basculez vers le <strong>Compte Marchand Pro (E-commerce)</strong> : bénéficiez de <strong>PUBLICATIONS ILLIMITÉES</strong>, gestion de la caisse COD et réseau de coursiers dédiés !
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <button type="button" className="btn btn-black" onClick={handleTrackOrView} style={{ width: '100%', fontSize: '0.9rem', padding: '0.75rem' }}>
            <i className="fa-solid fa-satellite-dish"></i> Suivre mon colis actif en cours
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleUpgradeMerchant}
            style={{ width: '100%', fontSize: '0.85rem', borderColor: '#059669', color: '#18181b', padding: '0.7rem', fontWeight: 700, background: '#ffffff' }}
          >
            <i className="fa-solid fa-store"></i> Passer au Compte Marchand (Publications Illimitées)
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={closeAllModals}
            style={{ width: '100%', fontSize: '0.82rem', borderColor: 'transparent', color: 'var(--oliv-gray-500)', padding: '0.4rem' }}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientLimitModal;
