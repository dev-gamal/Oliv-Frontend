import React from 'react';
import { useApp } from '../../context/AppContext';

export const OffersModal = () => {
  const {
    deliveries,
    modalState,
    closeAllModals,
    boostOffer,
    declineOffer,
    acceptOffer,
    openNegotiationChat,
    simulateIncomingDriverBid
  } = useApp();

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
              <i className="fa-solid fa-satellite-dish"></i>
            </div>
            <div>
              <h3 className="modal-title">Radar Live & Offres Livreurs</h3>
              <p className="modal-subtitle">
                Colis #{delivery.trackingNumber} • {delivery.originCity} ➔ {delivery.destCity} ({delivery.sizeLabel})
              </p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="modal-body" style={{ paddingTop: '1.25rem' }}>
          {/* inDrive Animated Radar Box */}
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
                  <div className="indrive-radar-subtitle">
                    <i className="fa-solid fa-motorcycle"></i> Livreurs à proximité en alerte sur votre trajet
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

            {/* inDrive Boost Action */}
            <div className="indrive-boost-actions">
              <span><i className="fa-solid fa-fire" style={{ color: '#059669' }}></i> Augmenter l'offre pour accélérer :</span>
              <button type="button" className="btn-indrive-boost" onClick={() => boostOffer(delivery.id, 10)}>
                <i className="fa-solid fa-bolt"></i> +10 DH
              </button>
              <button type="button" className="btn-indrive-boost" onClick={() => boostOffer(delivery.id, 20)}>
                <i className="fa-solid fa-bolt"></i> +20 DH
              </button>
              <button
                type="button"
                className="btn-indrive-boost outline"
                onClick={() => simulateIncomingDriverBid(delivery.id)}
                title="Simuler l'arrivée immédiate d'un coursier"
              >
                <i className="fa-solid fa-user-plus"></i> Alerter un livreur
              </button>
            </div>
          </div>

          {/* Offers Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--oliv-black)' }}>
              <i className="fa-solid fa-hand-holding-dollar"></i> Propositions reçues ({validOffers.length})
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)', fontWeight: 600 }}>
              <i className="fa-solid fa-coins" style={{ color: '#10b981' }}></i> Paiement 100% Cash à la livraison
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
                  border: '1.5px dashed var(--oliv-gray-300)'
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
                    fontSize: '1.4rem',
                    marginBottom: '0.75rem'
                  }}
                >
                  <i className="fa-solid fa-satellite-dish"></i>
                </div>
                <h4 style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.35rem' }}>
                  Radar actif : Recherche de livreurs à proximité...
                </h4>
                <p style={{ color: 'var(--oliv-gray-500)', fontSize: '0.84rem', maxWidth: '400px', margin: '0 auto 1.25rem' }}>
                  Votre offre de <strong>{currentClientPrice} DH</strong> est diffusée aux coursiers actifs sur votre itinéraire.
                </p>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-black btn-sm" onClick={() => simulateIncomingDriverBid(delivery.id)}>
                    <i className="fa-solid fa-bolt"></i> Simuler une offre entrante (inDrive)
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => boostOffer(delivery.id, 10)}>
                    <i className="fa-solid fa-fire" style={{ color: '#059669' }}></i> Augmenter de +10 DH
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
                        <img src={offer.driverAvatar} alt={offer.driverName} className="indrive-driver-avatar" />
                        <div className="indrive-driver-info">
                          <h4>
                            {offer.driverName}{' '}
                            <i className="fa-solid fa-circle-check" style={{ color: '#10b981', fontSize: '0.8rem' }} title="Livreur vérifié O'liv"></i>
                          </h4>
                          <div className="indrive-driver-badges">
                            <span className="star"><i className="fa-solid fa-star"></i> {offer.driverRating || '4.9'}</span>
                            <span>•</span>
                            <span><i className="fa-solid fa-motorcycle"></i> {offer.vehicle}</span>
                            <span>•</span>
                            <span style={{ color: '#059669', fontWeight: 700 }}>
                              <i className="fa-solid fa-location-dot"></i> {offer.eta || 'À 4 min • 1.6 km'}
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
                            <span className="indrive-price-diff equal">
                              <i className="fa-solid fa-check"></i> Au prix demandé
                            </span>
                          ) : diff > 0 ? (
                            <span className="indrive-price-diff above">
                              <i className="fa-solid fa-arrow-up"></i> +{diff} DH contre-offre
                            </span>
                          ) : (
                            <span className="indrive-price-diff equal">
                              <i className="fa-solid fa-arrow-down"></i> {diff} DH plus bas
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {offer.comment && (
                      <div className="indrive-offer-pitch">
                        <i className="fa-solid fa-quote-left" style={{ opacity: 0.4, marginRight: '4px' }}></i>
                        {offer.comment}
                      </div>
                    )}

                    <div className="indrive-offer-actions">
                      {isAccepted ? (
                        <span
                          className="meta-chip size-badge"
                          style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, fontSize: '0.85rem', padding: '8px 16px' }}
                        >
                          <i className="fa-solid fa-circle-check"></i> Offre validée • En cours de livraison
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline"
                            onClick={() => declineOffer(delivery.id, offer.id)}
                            title="Décliner cette offre"
                          >
                            <i className="fa-solid fa-xmark"></i> Refuser
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline"
                            onClick={() => openNegotiationChat(delivery.id, offer.id)}
                            title="Discuter ou contre-proposer"
                          >
                            <i className="fa-solid fa-comments"></i> Négocier
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-black"
                            onClick={() => acceptOffer(delivery.id, offer.id)}
                            style={{ background: '#0c0c0e', color: '#ffffff', fontWeight: 800, padding: '8px 16px', borderRadius: '9999px' }}
                          >
                            <i className="fa-solid fa-handshake"></i> Accepter ({offer.price} DH)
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
            <i className="fa-solid fa-money-bill-wave" style={{ color: '#059669' }}></i>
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
