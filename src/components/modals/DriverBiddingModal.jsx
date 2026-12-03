import { useState } from 'react';
import { Gavel, Route, Send, Wallet, X } from 'lucide-react';
import { useDeliveries } from '../../hooks/useDeliveries';
import { useModals, useToastActions } from '../../hooks/useUI';

export const DriverBiddingModal = () => {
  const { deliveries, submitDriverBid } = useDeliveries();
  const { modalState, closeAllModals } = useModals();
  const { showToast } = useToastActions();

  const isOpen = modalState.bidding;
  const colisId = modalState.biddingColisId;
  const delivery = deliveries.find((d) => d.id === colisId);

  const clientPrice = delivery?.budgetSuggested || 100;
  const [priceOverride, setPriceOverride] = useState(null);
  const price = priceOverride ?? clientPrice;

  const [vehicle, setVehicle] = useState('Kangoo Express (Utilitaire)');
  const [deliveryTime, setDeliveryTime] = useState("Aujourd'hui sous 1 heure");
  const [comment, setComment] = useState('Je prends en charge votre colis dès maintenant.');

  if (!isOpen || !delivery) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (delivery.status === 'delivered' || delivery.status === 'in_transit') {
      showToast('Action Impossible', 'Cette annonce est déjà expirée et ne peut plus recevoir de devis.', 'warning');
      closeAllModals();
      return;
    }

    submitDriverBid(delivery.id, price, vehicle, deliveryTime, comment);
    setPriceOverride(null);
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
      <div className="modal-container" style={{ maxWidth: '560px' }}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge" style={{ background: '#0c0c0e', color: '#34d399' }}>
              <Gavel size={18} />
            </div>
            <div>
              <h3 className="modal-title">Faire une proposition de prix</h3>
              <p className="modal-subtitle">
                {delivery.originCity} ➔ {delivery.destCity} • {delivery.sizeLabel}
              </p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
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
                <span className="meta-chip" style={{ background: '#ecfdf5', color: '#065f46', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Route size={13} /> Trajet direct
                </span>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Choisir un montant rapide (1 clic) :</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)', fontWeight: 600 }}>Style inDrive</span>
              </label>
              <div className="driver-bidding-chips-grid">
                {[0, 10, 20, 30].map((delta) => {
                  const chipVal = clientPrice + delta;
                  return (
                    <div
                      key={delta}
                      className={`quick-driver-chip ${price === chipVal ? 'selected' : ''}`}
                      onClick={() => setPriceOverride(chipVal)}
                    >
                      <span className="chip-label">{delta === 0 ? 'Accepter à' : `+${delta} DH`}</span>
                      <span className="chip-value">{chipVal} DH</span>
                    </div>
                  );
                })}
              </div>
            </div>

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
                  onChange={(e) => setPriceOverride(parseInt(e.target.value, 10) || 10)}
                  required
                />
                <span style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--oliv-gray-400)' }}>
                  DH
                </span>
              </div>

              <div style={{ marginTop: '8px', padding: '10px 14px', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: '#065f46', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Wallet size={14} color="#059669" />
                  Votre gain net estimé (70%) :
                </span>
                <strong style={{ color: '#047857', fontSize: '1.05rem', fontWeight: 900 }}>
                  {Math.round(price * 0.7)} DH Cash
                </strong>
              </div>
            </div>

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

            <div className="form-group">
              <label className="form-label">Message au client :</label>
              <textarea
                className="form-textarea"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="ex: Je suis actuellement dans votre quartier, trajet direct sans escales."
              />
              <div className="canned-messages-flex">
                <button type="button" className="canned-msg-btn" onClick={() => setComment('Je suis à 5 min, prêt à charger !')}>
                  À 5 min
                </button>
                <button type="button" className="canned-msg-btn" onClick={() => setComment('Coffre propre et sécurisé, trajet direct sans arrêt.')}>
                  Coffre sécurisé
                </button>
                <button type="button" className="canned-msg-btn" onClick={() => setComment('Départ immédiat dès validation.')}>
                  Départ immédiat
                </button>
                <button type="button" className="canned-msg-btn" onClick={() => setComment('Prix net en cash à la livraison.')}>
                  Cash direct
                </button>
              </div>
            </div>
          </div>

          <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button type="button" className="btn btn-outline" onClick={closeAllModals}>
              Annuler
            </button>
            <button type="submit" className="btn btn-black" style={{ padding: '0.85rem 1.6rem', fontWeight: 800, borderRadius: '9999px' }}>
              <Send size={15} /> Transmettre mon offre au client
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DriverBiddingModal;
