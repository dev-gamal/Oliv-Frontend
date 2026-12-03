import {
  ArrowDown,
  ArrowUp,
  Banknote,
  Bike,
  Check,
  CheckCircle2,
  Coins,
  Flame,
  HandCoins,
  Handshake,
  MapPin,
  MessageSquare,
  Radar,
  Star,
  UserPlus,
  X,
  Zap,
} from 'lucide-react';
import { useDeliveries } from '../../hooks/useDeliveries';
import { useModals } from '../../hooks/useUI';
import { USE_MOCKS, getDefaultAvatar } from '../../constants';

export const OffersModal = () => {
  const { deliveries, boostOffer, declineOffer, acceptOffer, simulateIncomingDriverBid } = useDeliveries();
  const { modalState, closeAllModals, openNegotiationChat } = useModals();

  const isOpen = modalState.offers;
  const colisId = modalState.offersColisId;

  if (!isOpen || !colisId) return null;

  const delivery = deliveries.find((d) => d.id === colisId);
  if (!delivery) return null;

  const validOffers = delivery.offers ? delivery.offers.filter((o) => o.status !== 'declined') : [];
  const currentClientPrice = delivery.budgetSuggested || 100;

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
      <div className="modal-container" style={{ maxWidth: '680px' }}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge" style={{ background: '#0c0c0e', color: '#34d399' }}>
              <Radar size={18} />
            </div>
            <div>
              <h3 className="modal-title">Radar Live &amp; Offres Livreurs</h3>
              <p className="modal-subtitle">
                Colis #{delivery.trackingNumber} • {delivery.originCity} ➔ {delivery.destCity} ({delivery.sizeLabel})
              </p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-body" style={{ paddingTop: '1.25rem' }}>
          <div className="indrive-radar-box">
            <div className="indrive-radar-header">
              <div className="indrive-radar-pulse-wrap">
                <div className="indrive-radar-scanner">
                  <div className="indrive-radar-dot"></div>
                </div>
                <div>
                  <div className="indrive-radar-title">
                    <span>Radar de recherche actif</span>
                    <span style={{ fontSize: '0.65rem', background: 'rgba(16,185,129,0.3)', color: '#a7f3d0', padding: '2px 8px', borderRadius: '9999px' }}>
                      EN DIRECT
                    </span>
                  </div>
                  <div className="indrive-radar-subtitle" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Bike size={13} /> Livreurs à proximité en alerte sur votre trajet
                  </div>
                </div>
              </div>

              <div className="indrive-radar-price-tag">
                <div className="label">Votre Offre</div>
                <div className="amount">
                  <span>{currentClientPrice}</span> <span style={{ fontSize: '0.8rem', color: '#ffffff' }}>DH</span>
                </div>
              </div>
            </div>

            <div className="indrive-boost-actions">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Flame size={13} color="#059669" /> Augmenter l&apos;offre pour accélérer :
              </span>
              <button type="button" className="btn-indrive-boost" onClick={() => boostOffer(delivery.id, 10)}>
                <Zap size={12} /> +10 DH
              </button>
              <button type="button" className="btn-indrive-boost" onClick={() => boostOffer(delivery.id, 20)}>
                <Zap size={12} /> +20 DH
              </button>
              {USE_MOCKS && (
                <button
                  type="button"
                  className="btn-indrive-boost outline"
                  onClick={() => simulateIncomingDriverBid(delivery.id)}
                  title="Simuler l'arrivée immédiate d'un coursier"
                >
                  <UserPlus size={12} /> Alerter un livreur
                </button>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--oliv-black)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <HandCoins size={15} /> Propositions reçues ({validOffers.length})
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Coins size={13} color="#10b981" /> Paiement 100% Cash à la livraison
            </div>
          </div>

          <div className="offers-list">
            {validOffers.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '2.5rem 1rem',
                  background: '#fafaf9',
                  borderRadius: 'var(--radius-lg)',
                  border: '1.5px dashed var(--oliv-gray-300)',
                }}
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: '#ecfdf5',
                    color: '#10b981',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.75rem',
                  }}
                >
                  <Radar size={22} />
                </div>
                <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.35rem' }}>
                  Radar actif : Recherche de livreurs à proximité...
                </h4>
                <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.84rem', maxWidth: '400px', margin: '0 auto 1.25rem' }}>
                  Votre offre de <strong>{currentClientPrice} DH</strong> est diffusée aux coursiers actifs sur votre itinéraire.
                </p>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  {USE_MOCKS && (
                    <button type="button" className="btn btn-black btn-sm" onClick={() => simulateIncomingDriverBid(delivery.id)}>
                      <Zap size={13} /> Simuler une offre entrante (inDrive)
                    </button>
                  )}
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => boostOffer(delivery.id, 10)}>
                    <Flame size={13} color="#059669" /> Augmenter de +10 DH
                  </button>
                </div>
              </div>
            ) : (
              validOffers.map((offer) => {
                const isAccepted = offer.status === 'accepted' || delivery.assignedDriverId === offer.driverId;
                const diff = offer.price - currentClientPrice;

                return (
                  <div key={offer.id} className={`indrive-offer-card ${isAccepted ? 'highlight' : ''}`}>
                    <div className="indrive-offer-top">
                      <div className="indrive-driver-meta">
                        <img src={offer.driverAvatar || getDefaultAvatar('driver')} alt={offer.driverName} className="indrive-driver-avatar" />
                        <div className="indrive-driver-info">
                          <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span>{offer.driverName}</span>
                            <CheckCircle2 size={14} color="#10b981" />
                          </h4>
                          <div className="indrive-driver-badges">
                            <span className="star" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <Star size={12} /> {offer.driverRating || '4.9'}
                            </span>
                            <span>•</span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <Bike size={12} /> {offer.vehicle}
                            </span>
                            <span>•</span>
                            <span style={{ color: '#059669', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <MapPin size={12} /> {offer.eta || 'À 4 min • 1.6 km'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="indrive-price-badge-col">
                        <div className="indrive-offer-price">
                          {offer.price} <span>DH</span>
                        </div>
                        <div>
                          {diff === 0 ? (
                            <span className="indrive-price-diff equal" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <Check size={11} /> Au prix demandé
                            </span>
                          ) : diff > 0 ? (
                            <span className="indrive-price-diff above" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <ArrowUp size={11} /> +{diff} DH contre-offre
                            </span>
                          ) : (
                            <span className="indrive-price-diff equal" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <ArrowDown size={11} /> {diff} DH plus bas
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {offer.comment && (
                      <div className="indrive-offer-pitch">
                        &laquo; {offer.comment} &raquo;
                      </div>
                    )}

                    <div className="indrive-offer-actions">
                      {isAccepted ? (
                        <span
                          className="meta-chip size-badge"
                          style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, fontSize: '0.85rem', padding: '8px 16px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                          <CheckCircle2 size={15} /> Offre validée • En cours de livraison
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline"
                            onClick={() => declineOffer(delivery.id, offer.id)}
                            title="Décliner cette offre"
                          >
                            <X size={13} /> Refuser
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline"
                            onClick={() => openNegotiationChat(delivery.id, offer.id)}
                            title="Discuter ou contre-proposer"
                          >
                            <MessageSquare size={13} /> Négocier
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-black"
                            onClick={() => acceptOffer(delivery.id, offer.id)}
                            style={{ background: '#0c0c0e', color: '#ffffff', fontWeight: 800, padding: '8px 16px', borderRadius: '9999px' }}
                          >
                            <Handshake size={14} /> Accepter ({offer.price} DH)
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--oliv-gray-500)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Banknote size={14} color="#059669" />
            <span>Zéro commission plateforme • 100% du prix va directement au livreur.</span>
          </div>
          <button type="button" className="btn btn-outline" onClick={closeAllModals}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default OffersModal;
