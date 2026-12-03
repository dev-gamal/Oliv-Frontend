import {
  CheckCircle2,
  Clock,
  Coins,
  Eye,
  Gavel,
  HandCoins,
  Hourglass,
  Lock,
  Navigation,
  Radar,
  Receipt,
  Route,
  Star,
  Truck,
  UserCheck,
  Wine,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useModals } from '../../hooks/useUI';
import { DEMAND_TYPES, VEHICLE_CONFIGS } from '../../data/mockData';
import { getDefaultAvatar } from '../../constants';
import AppIcon from '../common/AppIcon';

export const DeliveryCard = ({ delivery, onSelectOnMap }) => {
  const { user: currentUser } = useAuth();
  const {
    openOffersModal,
    openBiddingModalRaw,
    openGpsTracking,
    openReceiptModal,
    openRateDriverModal,
  } = useModals();

  const isClient = currentUser?.role === 'client';
  const isDelivered = delivery.status === 'delivered';
  const isInTransit = delivery.status === 'in_transit';
  const isPending = delivery.status === 'pending_offers' || delivery.status === 'confirmee';

  const offersCount = delivery.offers ? delivery.offers.length : 0;
  let lowestOffer = null;
  if (offersCount > 0) {
    lowestOffer = delivery.offers.reduce((min, cur) => (cur.price < min.price ? cur : min), delivery.offers[0]);
  }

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
  const driverEstGain = delivery.driverGain || Math.round(deliveryPure * 0.7);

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
        <span className={`status-badge ${statusClass}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          {isPending && <Clock size={12} />}
          {isInTransit && <Navigation size={12} />}
          {isDelivered && <Lock size={12} />}
          {statusLabel}
        </span>
      </div>

      <div className="card-body">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.85rem',
            paddingBottom: '0.65rem',
            borderBottom: '1px solid var(--oliv-gray-100)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img
              src={delivery.clientAvatar || getDefaultAvatar('client')}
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
              style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, fontSize: '0.7rem', padding: '2px 8px', border: '1px solid #a7f3d0', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <UserCheck size={11} /> Mehdi Alami
            </span>
          ) : (
            <span style={{ fontSize: '0.72rem', color: 'var(--oliv-gray-400)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={11} /> {delivery.createdAt || 'Récemment'}
            </span>
          )}
        </div>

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

        <div className="package-meta-chips">
          <span className={`meta-chip ${demandConfig.badgeColor}`} style={{ fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <AppIcon name={demandConfig.icon} size={12} /> {demandConfig.label}
          </span>

          <span
            className="meta-chip vehicle-badge"
            style={{ background: '#0c0c0e', color: '#ffffff', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            <AppIcon name={vehIcon} size={12} color="#10b981" /> {vehLabel}
          </span>

          {delivery.distanceKm > 0 && (
            <span className="meta-chip" style={{ background: '#f4f4f5', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Route size={12} /> {delivery.distanceKm} km
            </span>
          )}

          {delivery.codAmount > 0 && (
            <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <HandCoins size={12} /> COD : {delivery.codAmount} DH
            </span>
          )}

          {delivery.fragile && (
            <span className="meta-chip" style={{ background: '#fee2e2', color: '#b91c1c', border: '1px solid #fca5a5', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Wine size={12} /> Fragile
            </span>
          )}

          {(delivery.isExpress || delivery.urgency === 'express') && (
            <span className="meta-chip" style={{ background: '#fee2e2', color: '#b91c1c', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Zap size={12} /> Express Prioritaire
            </span>
          )}
        </div>

        <div className="package-item-desc" style={{ marginTop: '0.5rem', marginBottom: '0.65rem' }}>
          <strong>Contenu :</strong> {delivery.itemType || delivery.packageTitle}
          {delivery.orderRef && (
            <span style={{ marginLeft: '6px', fontSize: '0.75rem', color: '#7c3aed', fontWeight: 700 }}>
              (Réf: {delivery.orderRef})
            </span>
          )}
        </div>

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
            fontSize: '0.78rem',
          }}
        >
          <div>
            <span style={{ color: '#71717a' }}>Prix Client : </span>
            <strong style={{ color: '#0c0c0e', fontSize: '0.92rem' }}>{totalCourse} DH</strong>
            <span style={{ color: '#a1a1aa', fontSize: '0.7rem', marginLeft: '4px' }}>
              ({deliveryPure} DH course + {serviceFeePure} DH service)
            </span>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ color: '#059669', fontWeight: 800, background: '#ecfdf5', padding: '2px 8px', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Coins size={12} /> Gain Livreur : {driverEstGain} DH
            </span>
          </div>
        </div>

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
              fontSize: '0.8rem',
            }}
          >
            <div style={{ color: '#475569', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle2 size={14} color="#10b981" /> Colis remis en main propre &amp; code OTP validé
            </div>
            <span
              className="meta-chip"
              style={{ background: '#e2e8f0', color: '#334155', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <Lock size={11} /> Clôturée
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
              fontSize: '0.8rem',
            }}
          >
            <div style={{ color: '#047857', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Truck size={14} /> Livreur assigné • Course à {delivery.assignedPrice || 110} DH Cash
            </div>
            <span
              className="meta-chip"
              style={{ background: '#f4f4f5', color: '#18181b', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <Lock size={11} /> Offres Clôturées
            </span>
          </div>
        ) : offersCount > 0 ? (
          <div className="bids-preview-box">
            <div className="bids-left">
              <div className="bids-avatars">
                {delivery.offers.slice(0, 3).map((o) => (
                  <img key={o.id} src={o.driverAvatar || getDefaultAvatar('driver')} alt={o.driverName} title={`${o.driverName} (${o.price} DH)`} />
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
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <Hourglass size={13} />
            <Radar size={14} color="#10b981" />
            <span>Radar actif : En attente des propositions des coursiers...</span>
          </div>
        )}
      </div>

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
              <Receipt size={14} /> Voir le reçu officiel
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
                <Star size={14} color="#059669" /> Évaluer la course
              </button>
            ) : (
              <span
                className="meta-chip"
                style={{ background: '#f1f5f9', color: '#64748b', fontWeight: 800, padding: '6px 12px', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Lock size={12} /> Publication Expirée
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
              <Radar size={15} /> Suivre sur GPS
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
                <Eye size={15} /> Détails
              </button>
            ) : (
              <span className="meta-chip" style={{ background: '#ecfdf5', color: '#047857', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Route size={13} /> Course en cours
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
                <HandCoins size={15} /> Radar &amp; Offres ({offersCount})
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-dark"
                onClick={(e) => {
                  e.stopPropagation();
                  openBiddingModalRaw(delivery.id);
                }}
              >
                <Gavel size={15} /> Proposer un prix (DH)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DeliveryCard;
