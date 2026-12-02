import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

export const DriverBiddingModal = () => {
  const {
    deliveries,
    modalState,
    closeAllModals,
    submitDriverBid,
    showToast
  } = useApp();

  const isOpen = modalState.bidding;
  const colisId = modalState.biddingColisId;

  const [price, setPrice] = useState(100);
  const [vehicle, setVehicle] = useState('Kangoo Express (Utilitaire)');
  const [deliveryTime, setDeliveryTime] = useState("Aujourd'hui sous 1 heure");
  const [comment, setComment] = useState('Je prends en charge votre colis dès maintenant.');

  const delivery = deliveries.find((d) => d.id === colisId);

  useEffect(() => {
    if (delivery) {
      setPrice(delivery.budgetSuggested || 100);
    }
  }, [delivery]);

  if (!isOpen || !delivery) return null;

  const clientPrice = delivery.budgetSuggested || 100;

  const handleSelectQuickBid = (delta) => {
    setPrice(clientPrice + delta);
  };

  const handleCannedComment = (text) => {
    setComment(text);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (delivery.status === 'delivered' || delivery.status === 'in_transit') {
      showToast('Action Impossible', 'Cette annonce est déjà expirée et ne peut plus recevoir de devis.', 'warning');
      closeAllModals();
      return;
    }

    submitDriverBid(delivery.id, price, vehicle, deliveryTime, comment);
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
      <div className="modal-container" style={{ maxWidth: '560px' }}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge" style={{ background: '#0c0c0e', color: '#34d399' }}>
              <i className="fa-solid fa-gavel"></i>
            </div>
            <div>
              <h3 className="modal-title">Faire une proposition de prix</h3>
              <p className="modal-subtitle">
                {delivery.originCity} ➔ {delivery.destCity} • {delivery.sizeLabel}
              </p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Client Initial Offer Recap */}
            <div className="driver-client-recap-card">
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--oliv-gray-500)' }}>
                  Offre demandée par le client
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--oliv-black)' }}>
                  <span>{clientPrice}</span> <span style={{ fontSize: '0.85rem', color: 'var(--oliv-gray-500)' }}>DH</span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span className="meta-chip" style={{ background: '#ecfdf5', color: '#065f46', fontWeight: 700 }}>
                  <i className="fa-solid fa-route"></i> Trajet direct
                </span>
              </div>
            </div>

            {/* Quick 1-click chips */}
            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Choisir un montant rapide (1 clic) :</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)', fontWeight: 600 }}>Style inDrive ⚡</span>
              </label>
              <div className="driver-bidding-chips-grid">
                <div
                  className={`quick-driver-chip ${price === clientPrice ? 'selected' : ''}`}
                  onClick={() => handleSelectQuickBid(0)}
                >
                  <span className="chip-label">Accepter à</span>
                  <span className="chip-value">{clientPrice} DH</span>
                </div>
                <div
                  className={`quick-driver-chip ${price === clientPrice + 10 ? 'selected' : ''}`}
                  onClick={() => handleSelectQuickBid(10)}
                >
                  <span className="chip-label">+10 DH</span>
                  <span className="chip-value">{clientPrice + 10} DH</span>
                </div>
                <div
                  className={`quick-driver-chip ${price === clientPrice + 20 ? 'selected' : ''}`}
                  onClick={() => handleSelectQuickBid(20)}
                >
                  <span className="chip-label">+20 DH</span>
                  <span className="chip-value">{clientPrice + 20} DH</span>
                </div>
                <div
                  className={`quick-driver-chip ${price === clientPrice + 30 ? 'selected' : ''}`}
                  onClick={() => handleSelectQuickBid(30)}
                >
                  <span className="chip-label">+30 DH</span>
                  <span className="chip-value">{clientPrice + 30} DH</span>
                </div>
              </div>
            </div>

            {/* Custom Price */}
            <div className="form-group">
              <label className="form-label">
                Votre tarif proposé (DH) <span className="req">*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="number"
                  className="form-input"
                  style={{ fontSize: '1.5rem', fontWeight: 900, paddingRight: '60px' }}
                  value={price}
                  min="10"
                  onChange={(e) => setPrice(parseInt(e.target.value, 10) || 10)}
                  required
                />
                <span style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--oliv-gray-400)' }}>
                  DH
                </span>
              </div>

              {/* Rémunération nette livreur transparente (Section 7.2 & 9.5) */}
              <div style={{ marginTop: '8px', padding: '10px 14px', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: '#065f46', fontWeight: 700 }}>
                  <i className="fa-solid fa-wallet mr-1.5" style={{ color: '#059669' }}></i>
                  Votre gain net estimé (70%) :
                </span>
                <strong style={{ color: '#047857', fontSize: '1.05rem', fontWeight: 900 }}>
                  {Math.round(price * 0.70)} DH Cash
                </strong>
              </div>
            </div>

            {/* Vehicle & Time */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  Votre véhicule <span className="req">*</span>
                </label>
                <select className="form-select" value={vehicle} onChange={(e) => setVehicle(e.target.value)} required>
                  <option value="Scooter Yamaha NMAX (Rapide)">Scooter Yamaha NMAX (Rapide)</option>
                  <option value="Kangoo Express (Utilitaire)">Kangoo Express (Utilitaire)</option>
                  <option value="Dacia Dokker">Dacia Dokker</option>
                  <option value="Fourgon Transit (Gros volume)">Fourgon Transit (Gros volume)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Prise en charge estimée <span className="req">*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  value={deliveryTime}
                  onChange={(e) => setDeliveryTime(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div className="form-group">
              <label className="form-label">Message au client :</label>
              <textarea
                className="form-textarea"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="ex: Je suis actuellement dans votre quartier, trajet direct sans escales."
              ></textarea>
              <div className="canned-messages-flex">
                <button type="button" className="canned-msg-btn" onClick={() => handleCannedComment('🛵 Je suis à 5 min, prêt à charger !')}>
                  🛵 À 5 min
                </button>
                <button type="button" className="canned-msg-btn" onClick={() => handleCannedComment('📦 Coffre propre et sécurisé, trajet direct sans arrêt.')}>
                  📦 Coffre sécurisé
                </button>
                <button type="button" className="canned-msg-btn" onClick={() => handleCannedComment('⚡ Départ immédiat dès validation.')}>
                  ⚡ Départ immédiat
                </button>
                <button type="button" className="canned-msg-btn" onClick={() => handleCannedComment('🤝 Prix net en cash à la livraison.')}>
                  🤝 Cash direct
                </button>
              </div>
            </div>
          </div>

          <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button type="button" className="btn btn-outline" onClick={closeAllModals}>
              Annuler
            </button>
            <button type="submit" className="btn btn-black" style={{ padding: '0.85rem 1.6rem', fontWeight: 800, borderRadius: '9999px' }}>
              <i className="fa-solid fa-paper-plane"></i> Transmettre mon offre au client
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DriverBiddingModal;
