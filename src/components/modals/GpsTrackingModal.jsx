import { useState, useEffect, useRef, useCallback } from 'react';
import L from 'leaflet';
import {
  CheckCircle2,
  Crosshair,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Radar,
  Receipt,
  Star,
  Wifi,
  X,
} from 'lucide-react';
import { useDeliveries } from '../../hooks/useDeliveries';
import { useModals } from '../../hooks/useUI';
import { INITIAL_DRIVERS } from '../../data/mockData';
import { USE_MOCKS, getDefaultAvatar } from '../../constants';
import websocketService from '../../services/websocketService';

function generateWaypoints(lat1, lng1, lat2, lng2, steps = 40) {
  const points = [];
  const midLat = (lat1 + lat2) / 2 + Math.sin(lat1) * 0.05;
  const midLng = (lng1 + lng2) / 2 + Math.cos(lng2) * 0.05;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const lat = (1 - t) * (1 - t) * lat1 + 2 * (1 - t) * t * midLat + t * t * lat2;
    const lng = (1 - t) * (1 - t) * lng1 + 2 * (1 - t) * t * midLng + t * t * ((1 - t) * lng1 + t * lng2);
    points.push([lat, lng]);
  }
  return points;
}

export const GpsTrackingModal = () => {
  const { deliveries, completeDeliveryWithOtp } = useDeliveries();
  const { modalState, closeAllModals, openReceiptModal } = useModals();

  const isOpen = modalState.gps;
  const colisId = modalState.gpsColisId;

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const intervalRef = useRef(null);
  const courierMarkerRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [wsStatus, setWsStatus] = useState('disconnected');
  const [telemetry, setTelemetry] = useState({
    speed: 78,
    eta: 28,
    distLeft: 34,
    stepText: "En transit sur l'autoroute A1 vers la destination",
  });

  const delivery = deliveries.find((d) => d.id === colisId);

  const initMap = useCallback(() => {
    if (!mapContainerRef.current || !delivery) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const origLat = delivery.originCoords ? delivery.originCoords.lat : 33.5731;
    const origLng = delivery.originCoords ? delivery.originCoords.lng : -7.5898;
    const destLat = delivery.destCoords ? delivery.destCoords.lat : 34.0209;
    const destLng = delivery.destCoords ? delivery.destCoords.lng : -6.8416;

    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      attributionControl: false,
    }).setView([origLat, origLng], 9);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
    }).addTo(map);

    const waypoints = generateWaypoints(origLat, origLng, destLat, destLng, 40);

    const routePolyline = L.polyline(waypoints, {
      color: '#10b981',
      weight: 5,
      opacity: 0.85,
      dashArray: '8, 8',
      lineCap: 'round',
    }).addTo(map);

    const originIcon = L.divIcon({
      className: 'custom-pin-wrap',
      html: `<div class="custom-city-pin origin" style="font-weight:900;font-size:12px;">A</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
    L.marker([origLat, origLng], { icon: originIcon })
      .addTo(map)
      .bindPopup(`<b>Départ :</b> ${delivery.originCity}<br>${delivery.originAddress}`);

    const destIcon = L.divIcon({
      className: 'custom-pin-wrap',
      html: `<div class="custom-city-pin dest" style="font-weight:900;font-size:12px;">B</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
    L.marker([destLat, destLng], { icon: destIcon })
      .addTo(map)
      .bindPopup(`<b>Arrivée :</b> ${delivery.destCity}<br>${delivery.destAddress}`);

    map.fitBounds(routePolyline.getBounds(), { padding: [50, 50] });

    const courierIcon = L.divIcon({
      className: 'custom-pin-wrap',
      html: `<div class="custom-courier-pin" id="courierPinPulse" style="font-weight:900;font-size:11px;">GPS</div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });

    let currentIndex = delivery.status === 'delivered' ? waypoints.length - 1 : Math.floor(waypoints.length * 0.35);
    const courierMarker = L.marker(waypoints[currentIndex], { icon: courierIcon }).addTo(map);
    courierMarkerRef.current = courierMarker;
    mapInstanceRef.current = map;

    if (USE_MOCKS && delivery.status === 'in_transit') {
      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        if (isPaused) return;

        currentIndex += 1;
        if (currentIndex >= waypoints.length) {
          currentIndex = waypoints.length - 1;
          clearInterval(intervalRef.current);
          setTelemetry((prev) => ({
            ...prev,
            speed: 0,
            eta: 0,
            distLeft: 0,
            stepText: `Colis arrivé à ${delivery.destCity} ! Remise en main propre en cours.`,
          }));
          return;
        }

        const nextPos = waypoints[currentIndex];
        courierMarker.setLatLng(nextPos);

        const progress = Math.round((currentIndex / (waypoints.length - 1)) * 100);
        const distLeft = Math.max(0, Math.round(120 * (1 - progress / 100)));
        const eta = Math.max(0, Math.round(distLeft * 1.1));
        const speed = progress >= 100 ? 0 : Math.floor(65 + Math.random() * 20);

        let step = "En sortie de ville vers l'autoroute";
        if (progress > 50) step = `En transit sur voie rapide vers ${delivery.destCity}`;
        if (progress > 85) step = 'À proximité immédiate du lieu de livraison !';

        setTelemetry({ speed, eta, distLeft, stepText: step });
      }, 1600 / speedMultiplier);
    }
  }, [delivery, isPaused, speedMultiplier]);

  useEffect(() => {
    if (isOpen && delivery) {
      const timer = setTimeout(() => {
        initMap();
      }, 200);
      return () => {
        clearTimeout(timer);
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }
  }, [isOpen, delivery, initMap]);

  // Souscription WebSocket STOMP temps réel (hors mode mock)
  useEffect(() => {
    if (!isOpen || !delivery || USE_MOCKS || !delivery.tokenSuiviDestinataire) {
      return undefined;
    }

    const unsubStatus = websocketService.onStatusChange(setWsStatus);
    const subId = websocketService.subscribeToTracking(delivery.tokenSuiviDestinataire, (event) => {
      if (event?.latitude && event?.longitude && courierMarkerRef.current) {
        courierMarkerRef.current.setLatLng([event.latitude, event.longitude]);
        setTelemetry((prev) => ({
          ...prev,
          speed: Math.round(event.vitesseKmh || prev.speed),
          stepText: `Suivi temps réel : ${event.statut || 'EN_LIVRAISON'}`,
        }));
      }
    });

    return () => {
      unsubStatus();
      websocketService.unsubscribe(subId);
    };
  }, [isOpen, delivery]);

  if (!isOpen || !delivery) return null;

  const driver = INITIAL_DRIVERS.find((d) => d.id === delivery.assignedDriverId) || INITIAL_DRIVERS[0];
  const cleanPhone = (driver.phone || '+212661458923').replace(/\D/g, '');
  const waMsg = encodeURIComponent(
    `Salam ${driver.name} ! Je suis en train de suivre le colis O'liv #${delivery.trackingNumber} (${delivery.originCity} vers ${delivery.destCity}). Où êtes-vous exactement ?`
  );

  const handleValidateDelivered = () => {
    completeDeliveryWithOtp(delivery.id, delivery.otpCode || '4829');
  };

  const handleRecenter = () => {
    if (mapInstanceRef.current && courierMarkerRef.current) {
      mapInstanceRef.current.setView(courierMarkerRef.current.getLatLng(), 11, { animate: true });
    }
  };

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
      <div className="modal-container modal-lg">
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge">
              <Radar size={18} />
            </div>
            <div>
              <h3 className="modal-title">Suivi GPS Satellite en Direct</h3>
              <p className="modal-subtitle">
                Colis <strong>#{delivery.trackingNumber}</strong> • {delivery.originCity} vers {delivery.destCity}
              </p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={closeAllModals}>
            <X size={16} />
          </button>
        </div>

        <div className="gps-tracking-layout">
          <div className="gps-map-container" style={{ position: 'relative', minHeight: '380px' }}>
            <div ref={mapContainerRef} style={{ height: '100%', width: '100%', minHeight: '380px' }}></div>
            <div className="map-floating-bar">
              <span className="live-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Radar size={12} /> {USE_MOCKS ? 'LIVE GPS' : wsStatus === 'connected' ? 'WS LIVE' : wsStatus.toUpperCase()}
              </span>
              {USE_MOCKS && (
                <>
                  <button type="button" className="btn btn-sm btn-outline" onClick={() => setIsPaused(!isPaused)}>
                    {isPaused ? <Play size={12} /> : <Pause size={12} />} {isPaused ? 'Reprendre' : 'Pause'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setSpeedMultiplier((prev) => (prev === 1 ? 3 : 1))}
                  >
                    Vitesse: x{speedMultiplier}
                  </button>
                </>
              )}
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={handleRecenter}
                title="Recentrer sur le coursier"
              >
                <Crosshair size={13} />
              </button>
            </div>
          </div>

          <div className="gps-sidebar-panel">
            <div className="gps-status-header">
              <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--oliv-gray-500)' }}>
                Statut du Colis
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--oliv-black)', marginTop: '2px' }}>
                {telemetry.stepText}
              </div>
            </div>

            <div className="gps-telemetry-grid">
              <div className="telemetry-card">
                <span className="telemetry-label">Vitesse</span>
                <span className="telemetry-val">{telemetry.speed} km/h</span>
              </div>
              <div className="telemetry-card">
                <span className="telemetry-label">Temps estimé (ETA)</span>
                <span className="telemetry-val highlight">
                  {delivery.status === 'delivered' ? 'Livré' : `${telemetry.eta} min`}
                </span>
              </div>
              <div className="telemetry-card">
                <span className="telemetry-label">Distance</span>
                <span className="telemetry-val">{telemetry.distLeft} km</span>
              </div>
              <div className="telemetry-card">
                <span className="telemetry-label">Signal GPS</span>
                <span className="telemetry-val" style={{ color: '#059669', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Wifi size={13} /> 99%
                </span>
              </div>
            </div>

            <div className="driver-contact-card">
              <div className="driver-profile-row">
                <img src={driver.avatar || getDefaultAvatar('driver')} alt={driver.name} />
                <div className="driver-info-meta">
                  <h4>{driver.name}</h4>
                  <p>{driver.vehicle} • {delivery.assignedPrice || delivery.budgetSuggested || 110} DH</p>
                  <span className="rating-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={11} /> {driver.rating || 4.9} (142 avis)
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <a href={`tel:${driver.phone}`} className="btn btn-sm btn-black" style={{ flex: 1, textAlign: 'center' }}>
                  <Phone size={13} /> Appeler
                </a>
                <a
                  href={`https://wa.me/${cleanPhone}?text=${waMsg}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline"
                  style={{ color: '#059669', borderColor: '#86efac', flex: 1, textAlign: 'center' }}
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
              </div>
            </div>

            <div className="otp-verification-box">
              <div className="otp-title">Code secret de remise (OTP)</div>
              <div className="otp-code">{delivery.otpCode || '4829'}</div>
              <div className="otp-desc">
                Donnez ce code 4 chiffres au livreur <strong>uniquement après réception</strong> de votre colis en main propre.
              </div>
            </div>

            <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid var(--oliv-gray-200)' }}>
              {delivery.status === 'delivered' ? (
                <button
                  type="button"
                  className="btn btn-black"
                  onClick={() => {
                    closeAllModals();
                    openReceiptModal(delivery.id);
                  }}
                  style={{ width: '100%', borderRadius: '9999px', fontWeight: 800, padding: '0.85rem' }}
                >
                  <Receipt size={15} /> Colis Livré • Voir le reçu officiel
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-black"
                  onClick={handleValidateDelivered}
                  style={{
                    width: '100%',
                    borderRadius: '9999px',
                    fontWeight: 800,
                    background: '#0c0c0e',
                    color: '#ffffff',
                    padding: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                  }}
                >
                  <CheckCircle2 size={16} color="#10b981" /> Valider la remise du colis (Livré &amp; Payé Cash)
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GpsTrackingModal;
