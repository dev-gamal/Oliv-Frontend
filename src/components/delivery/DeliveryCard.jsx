import React from 'react';
import { useApp } from '../../context/AppContext';
import { PACKAGE_SIZES, DEMAND_TYPES, VEHICLE_CONFIGS } from '../../data/mockData';

export const DeliveryCard = ({ delivery, onSelectOnMap }) => {
  const {
    currentUser,
    openOffersModal,
    openBiddingModal,
    openGpsTracking,
    openReceiptModal,
    openRateDriverModal
  } = useApp();

  const isClient = currentUser && currentUser.role === 'client';
  const isDriver = currentUser && currentUser.role === 'driver';
  const isMerchant = currentUser && currentUser.role === 'merchant';
  const isDelivered = delivery.status === 'delivered';
  const isInTransit = delivery.status === 'in_transit';
  const isPending = delivery.status === 'pending_offers' || delivery.status === 'confirmee';

  const offersCount = delivery.offers ? delivery.offers.length : 0;
  let lowestOffer = null;
  if (offersCount > 0) {
    lowestOffer = delivery.offers.reduce((min, cur) => (cur.price < min.price ? cur : min), delivery.offers[0]);
  }

  const sizeConfig = PACKAGE_SIZES[delivery.size] || PACKAGE_SIZES.medium;
  const demandConfig = DEMAND_TYPES[delivery.demandType] || DEMAND_TYPES.colis;
  const vehicleConfig = VEHICLE_CONFIGS[delivery.vehicleType] || VEHICLE_CONFIGS.moto;

  let statusLabel = '';
  let statusClass = '';
  if (isPending) {
    statusLabel = `En recherche de livreur (${offersCount} offre${offersCount > 1 ? 's' : ''})`;
    statusClass = 'pending_offers';
  } else if (isInTransit) {
    statusLabel = "En cours d'acheminement";
    statusClass = 'in_transit';
  } else if (isDelivered) {
    statusLabel = 'Livré avec succès • Preuve OTP validée';
    statusClass = 'delivered';
  }

  const vehIcon = delivery.vehicleIcon || vehicleConfig.icon || 'fa-motorcycle';
  const vehLabel = delivery.vehicleLabel || vehicleConfig.label || 'Moto';

  const totalCourse = delivery.assignedPrice || delivery.budgetSuggested || 35;
  const deliveryPure = delivery.deliveryPrice || Math.max(10, totalCourse - 3);
  const serviceFeePure = delivery.serviceFee || 3;
  const driverEstGain = delivery.driverGain || Math.round(deliveryPure * 0.70);

  return (
    <div
      className="delivery-card"
      id={`card-${delivery.id}`}
      onClick={() => onSelectOnMap && onSelectOnMap(delivery.id)}
      style={{ cursor: onSelectOnMap ? 'pointer' : 'default' }}
      title={onSelectOnMap ? 'Cliquer pour afficher sur la carte' : ''}
    >
      <div className="card-top">
        <span className="tracking-pill">{delivery.trackingNumber}</span>
        <span className={`status-badge ${statusClass}`}>
          {isPending && <i className="fa-regular fa-clock" style={{ marginRight: '4px' }}></i>}
          {isInTransit && <i className="fa-solid fa-location-arrow" style={{ marginRight: '4px' }}></i>}
          {isDelivered && <i className="fa-solid fa-lock" style={{ marginRight: '4px' }}></i>}
          {statusLabel}
        </span>
      </div>

      <div className="card-body">
        {/* Sender header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.85rem',
            paddingBottom: '0.65rem',
            borderBottom: '1px solid var(--oliv-gray-100)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img
              src={
                delivery.clientAvatar ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
              }
              alt={delivery.clientName}
              style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--oliv-gray-200)' }}
            />
            <div>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--oliv-black)' }}>
                {delivery.clientName}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--oliv-gray-400)', marginLeft: '4px' }}>
                • Expéditeur
              </span>
            </div>
          </div>

          {delivery.clientName === 'Mehdi Alami' ? (
            <span
              className="meta-chip"
              style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, fontSize: '0.7rem', padding: '2px 8px', border: '1px solid #a7f3d0' }}
            >
              <i className="fa-solid fa-user-check"></i> Mehdi Alami
            </span>
          ) : (
            <span style={{ fontSize: '0.72rem', color: 'var(--oliv-gray-400)' }}>
              <i className="fa-regular fa-clock"></i> {delivery.createdAt || 'Récemment'}
            </span>
          )}
        </div>

        {/* Route visualization */}
        <div className="delivery-route-visual">
          <div className="route-indicator-line">
            <span className="dot-point dot-origin"></span>
            <span className="line-connector"></span>
            <span className="dot-point dot-dest"></span>
          </div>
          <div className="route-text-col">
            <div className="route-point">
              <span className="point-label">Départ</span>
              <span className="point-city">{delivery.originCity}</span>
              <span className="point-address">{delivery.originAddress}</span>
            </div>
            <div className="route-point">
              <span className="point-label">Arrivée</span>
              <span className="point-city">{delivery.destCity}</span>
              <span className="point-address">{delivery.destAddress}</span>
            </div>
          </div>
        </div>

        {/* Meta chips v3.0 */}
        <div className="package-meta-chips">
          {/* Type de demande officiel v3.0 */}
          <span className={`meta-chip ${demandConfig.badgeColor}`} style={{ fontWeight: 800 }}>
            <i className={`fa-solid ${demandConfig.icon}`}></i> {demandConfig.label}
          </span>

          <span
            className="meta-chip vehicle-badge"
            style={{ background: '#0c0c0e', color: '#ffffff', fontWeight: 800 }}
          >
            <i className={`fa-solid ${vehIcon}`} style={{ color: '#10b981' }}></i> {vehLabel}
          </span>

          {delivery.distanceKm && (
            <span className="meta-chip" style={{ background: '#f4f4f5', fontWeight: 700 }}>
              <i className="fa-solid fa-route"></i> {delivery.distanceKm} km
            </span>
          )}

          {delivery.codAmount > 0 && (
            <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800 }}>
              <i className="fa-solid fa-hand-holding-dollar"></i> COD : {delivery.codAmount} DH
            </span>
          )}

          {delivery.fragile && (
            <span className="meta-chip" style={{ background: '#fee2e2', color: '#b91c1c', border: '1px solid #fca5a5' }}>
              <i className="fa-solid fa-wine-glass"></i> Fragile
            </span>
          )}

          {(delivery.isExpress || delivery.urgency === 'express') && (
            <span className="meta-chip" style={{ background: '#fee2e2', color: '#b91c1c', fontWeight: 800 }}>
              <i className="fa-solid fa-bolt"></i> Express Prioritaire
            </span>
          )}
        </div>

        {/* Content */}
        <div className="package-item-desc" style={{ marginTop: '0.5rem', marginBottom: '0.65rem' }}>
          <strong>Contenu :</strong> {delivery.itemType || delivery.packageTitle}
          {delivery.orderRef && (
            <span style={{ marginLeft: '6px', fontSize: '0.75rem', color: '#7c3aed', fontWeight: 700 }}>
              (Réf: {delivery.orderRef})
            </span>
          )}
        </div>

        {/* Transparent Pricing Breakdown v3.0 (Section 9.1 & 19) */}
        <div
          style={{
            background: '#fafaf9',
            border: '1px solid #e4e4e7',
            borderRadius: 'var(--radius-md)',
            padding: '8px 12px',
            marginBottom: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.78rem'
          }}
        >
          <div>
            <span style={{ color: '#71717a' }}>Prix Client : </span>
            <strong style={{ color: '#0c0c0e', fontSize: '0.92rem' }}>{totalCourse} DH</strong>
            <span style={{ color: '#a1a1aa', fontSize: '0.7rem', marginLeft: '4px' }}>
              ({deliveryPure} DH course + {serviceFeePure} DH service)
            </span>
          </div>

          {/* Côté Livreur : Gain net affiché avant acceptation (Section 7.2 & 9.5) */}
          <div style={{ textAlign: 'right' }}>
            <span style={{ color: '#059669', fontWeight: 800, background: '#ecfdf5', padding: '2px 8px', borderRadius: '4px' }}>
              <i className="fa-solid fa-coins mr-1"></i> Gain Livreur : {driverEstGain} DH
            </span>
          </div>
        </div>

        {/* Offers / Status area */}
        {isDelivered ? (
          <div
            style={{
              background: '#f8fafc',
              border: '1px dashed #cbd5e1',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.8rem'
            }}
          >
            <div style={{ color: '#475569', fontWeight: 700 }}>
              <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginRight: '4px' }}></i> Colis remis en main propre & code OTP validé
            </div>
            <span
              className="meta-chip"
              style={{ background: '#e2e8f0', color: '#334155', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px' }}
            >
              <i className="fa-solid fa-lock"></i> Clôturée
            </span>
          </div>
        ) : isInTransit ? (
          <div
            style={{
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.8rem'
            }}
          >
            <div style={{ color: '#047857', fontWeight: 700 }}>
              <i className="fa-solid fa-truck-fast" style={{ marginRight: '4px' }}></i> Livreur assigné • Course à {delivery.assignedPrice || 110} DH Cash
            </div>
            <span
              className="meta-chip"
              style={{ background: '#f4f4f5', color: '#18181b', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px' }}
            >
              <i className="fa-solid fa-lock"></i> Offres Clôturées
            </span>
          </div>
        ) : offersCount > 0 ? (
          <div className="bids-preview-box">
            <div className="bids-left">
              <div className="bids-avatars">
                {delivery.offers.slice(0, 3).map((o) => (
                  <img key={o.id} src={o.driverAvatar} alt={o.driverName} title={`${o.driverName} (${o.price} DH)`} />
                ))}
              </div>
              <span className="bids-count-label">
                {offersCount} offre{offersCount > 1 ? 's' : ''} de livreurs
              </span>
            </div>
            {lowestOffer && (
              <div className="lowest-bid-tag">
                <span className="lowest-bid-title">Meilleur prix</span>
                <div className="lowest-bid-val">{lowestOffer.price} DH</div>
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              background: '#f8fafc',
              border: '1px dashed var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '0.65rem 1rem',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              textAlign: 'center'
            }}
          >
            <i className="fa-solid fa-hourglass-start"></i>{' '}
            <i className="fa-solid fa-satellite-dish" style={{ color: '#10b981' }}></i> Radar actif : En attente des propositions des coursiers...
          </div>
        )}
      </div>

      {/* Card footer buttons */}
      <div className="card-footer">
        {isDelivered ? (
          <>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                openReceiptModal(delivery.id);
              }}
            >
              <i className="fa-solid fa-receipt"></i> Voir le reçu officiel
            </button>
            {isClient ? (
              <button
                type="button"
                className="btn btn-black btn-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  openRateDriverModal(delivery.id);
                }}
              >
                <i className="fa-solid fa-star" style={{ color: '#059669' }}></i> Évaluer la course
              </button>
            ) : (
              <span
                className="meta-chip"
                style={{ background: '#f1f5f9', color: '#64748b', fontWeight: 800, padding: '6px 12px', fontSize: '0.75rem' }}
              >
                <i className="fa-solid fa-lock"></i> Publication Expirée
              </span>
            )}
          </>
        ) : isInTransit ? (
          <>
            <button
              type="button"
              className="btn btn-primary"
              onClick={(e) => {
                e.stopPropagation();
                openGpsTracking(delivery.id);
              }}
            >
              <i className="fa-solid fa-satellite-dish"></i> Suivre sur GPS
            </button>
            {isClient ? (
              <button
                type="button"
                className="btn btn-outline"
                onClick={(e) => {
                  e.stopPropagation();
                  openOffersModal(delivery.id);
                }}
              >
                <i className="fa-solid fa-eye"></i> Détails
              </button>
            ) : (
              <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 700 }}>
                <i className="fa-solid fa-road"></i> Course en cours
              </span>
            )}
          </>
        ) : (
          <>
            {isClient ? (
              <button
                type="button"
                className="btn btn-outline"
                onClick={(e) => {
                  e.stopPropagation();
                  openOffersModal(delivery.id);
                }}
              >
                <i className="fa-solid fa-hand-holding-dollar"></i> Radar & Offres ({offersCount})
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-dark"
                onClick={(e) => {
                  e.stopPropagation();
                  openBiddingModal(delivery.id);
                }}
              >
                <i className="fa-solid fa-gavel"></i> Proposer un prix (DH)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DeliveryCard;
