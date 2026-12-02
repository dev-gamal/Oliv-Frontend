import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { useApp } from '../../context/AppContext';
import { MOROCCAN_CITIES } from '../../data/mockData';
import { playNotificationChime } from '../../utils/audio';

export const RoutePickerModal = ({ onRouteConfirmed }) => {
  const { modalState, setModalState, showToast } = useApp();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({ origin: null, dest: null, line: null });

  const [activeMode, setActiveMode] = useState('origin');
  const [origin, setOrigin] = useState({
    city: 'Casablanca',
    address: 'Maârif',
    coords: { lat: 33.5852, lng: -7.6322 }
  });
  const [dest, setDest] = useState({
    city: 'Rabat',
    address: 'Agdal',
    coords: { lat: 34.0080, lng: -6.8520 }
  });
  const [distanceKm, setDistanceKm] = useState(86.4);

  const isOpen = modalState.routePicker;

  const close = () => {
    setModalState((prev) => ({ ...prev, routePicker: false }));
  };

  const findClosestLocation = (lat, lng) => {
    let closestCity = MOROCCAN_CITIES[0];
    let minDistance = Infinity;

    MOROCCAN_CITIES.forEach((c) => {
      const dLat = (c.lat - lat) * 111;
      const dLng = (c.lng - lng) * 111 * Math.cos((lat * Math.PI) / 180);
      const dist = Math.sqrt(dLat * dLat + dLng * dLng);
      if (dist < minDistance) {
        minDistance = dist;
        closestCity = c;
      }
    });

    let address = closestCity.regions && closestCity.regions.length ? closestCity.regions[0] : 'Centre Ville';
    if (closestCity.regions && closestCity.regions.length > 1) {
      const hash = Math.abs(Math.round((lat + lng) * 1000)) % closestCity.regions.length;
      address = closestCity.regions[hash] || closestCity.regions[0];
    }

    return { city: closestCity.name, address };
  };

  // Initialize or update map
  useEffect(() => {
    if (!isOpen) {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      return;
    }

    const timer = setTimeout(() => {
      if (!mapContainerRef.current) return;

      if (!mapInstanceRef.current) {
        const map = L.map(mapContainerRef.current, {
          zoomControl: true,
          attributionControl: false
        }).setView([33.8, -7.2], 7);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 18
        }).addTo(map);

        map.on('click', (e) => {
          const lat = e.latlng.lat;
          const lng = e.latlng.lng;
          const loc = findClosestLocation(lat, lng);

          if (activeMode === 'origin') {
            setOrigin({ city: loc.city, address: loc.address, coords: { lat, lng } });
            setActiveMode('dest');
            showToast('Départ positionné', 'Point de départ placé ! Cliquez sur la carte pour placer l\'arrivée.', 'info');
          } else {
            setDest({ city: loc.city, address: loc.address, coords: { lat, lng } });
            showToast('Arrivée positionnée', 'Point d\'arrivée placé ! Vérifiez et cliquez sur Valider ce Trajet GPS.', 'success');
          }
        });

        mapInstanceRef.current = map;
      }

      updateMarkers();
    }, 200);

    return () => clearTimeout(timer);
  }, [isOpen, activeMode]);

  // Update map markers whenever origin or dest changes
  const updateMarkers = () => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (markersRef.current.origin) map.removeLayer(markersRef.current.origin);
    if (markersRef.current.dest) map.removeLayer(markersRef.current.dest);
    if (markersRef.current.line) map.removeLayer(markersRef.current.line);

    const originIcon = L.divIcon({
      className: 'custom-leaflet-marker route-picker-origin-marker',
      html: `
        <div style="background:#059669; color:white; width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:0 3px 12px rgba(5,150,105,0.45); border:3px solid white; font-size:15px;">
          <i class="fa-solid fa-location-dot"></i>
        </div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 34]
    });

    const destIcon = L.divIcon({
      className: 'custom-leaflet-marker route-picker-dest-marker',
      html: `
        <div style="background:#0c0c0e; color:white; width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:0 3px 12px rgba(0,0,0,0.45); border:3px solid white; font-size:14px;">
          <i class="fa-solid fa-flag-checkered"></i>
        </div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 34]
    });

    const mOrigin = L.marker([origin.coords.lat, origin.coords.lng], { icon: originIcon }).addTo(map);
    const mDest = L.marker([dest.coords.lat, dest.coords.lng], { icon: destIcon }).addTo(map);

    const line = L.polyline(
      [
        [origin.coords.lat, origin.coords.lng],
        [dest.coords.lat, dest.coords.lng]
      ],
      { color: '#059669', weight: 3.5, dashArray: '6, 8', opacity: 0.9 }
    ).addTo(map);

    markersRef.current = { origin: mOrigin, dest: mDest, line };

    const distMeters = L.latLng(origin.coords.lat, origin.coords.lng).distanceTo(
      L.latLng(dest.coords.lat, dest.coords.lng)
    );
    const calculatedKm = Math.max(0.8, distMeters / 1000);
    setDistanceKm(calculatedKm);

    const bounds = L.latLngBounds([
      [origin.coords.lat, origin.coords.lng],
      [dest.coords.lat, dest.coords.lng]
    ]);
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
  };

  useEffect(() => {
    if (mapInstanceRef.current) {
      updateMarkers();
    }
  }, [origin, dest]);

  const locateUserGps = () => {
    if (!navigator.geolocation) {
      showToast('GPS non supporté', 'Géolocalisation indisponible sur cet appareil.', 'warning');
      return;
    }
    showToast('Recherche GPS...', 'Acquisition de vos coordonnées satellites...', 'info');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const loc = findClosestLocation(lat, lng);
        setOrigin({ city: loc.city, address: loc.address, coords: { lat, lng } });
        setActiveMode('dest');
        playNotificationChime('ping');
        showToast('Position Localisée', `Départ fixé à ${loc.city} (${loc.address})`, 'success');
      },
      () => {
        showToast('Position introuvable', 'Veuillez cliquer directement sur la carte.', 'warning');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const swapPoints = () => {
    const temp = { ...origin };
    setOrigin({ ...dest });
    setDest(temp);
    playNotificationChime('ping');
    showToast('Trajet Inversé', `Départ: ${dest.city} ➔ Arrivée: ${origin.city}`, 'info');
  };

  const confirmRoute = () => {
    if (onRouteConfirmed) {
      onRouteConfirmed({ origin, dest, distanceKm });
    }
    close();
    playNotificationChime('success');
    showToast('Trajet GPS Configuré !', `Trajet appliqué (${distanceKm.toFixed(1)} km).`, 'success');
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="modal-container modal-lg" style={{ maxWidth: '820px' }}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon-badge" style={{ background: '#0c0c0e', color: '#ffffff' }}>
              <i className="fa-solid fa-map-location-dot"></i>
            </div>
            <div>
              <h3 className="modal-title">Localiser Départ & Arrivée sur Carte GPS</h3>
              <p className="modal-subtitle">Cliquez sur la carte pour définir vos 2 adresses</p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={close}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="modal-body" style={{ padding: '1.25rem 1.5rem' }}>
          <div className="route-picker-controls">
            <div className="route-picker-mode-tabs">
              <button
                type="button"
                className={`route-picker-mode-btn ${activeMode === 'origin' ? 'active' : ''}`}
                onClick={() => setActiveMode('origin')}
              >
                <i className="fa-solid fa-location-dot" style={{ color: '#059669' }}></i> 1. Point de Départ
              </button>
              <button
                type="button"
                className={`route-picker-mode-btn ${activeMode === 'dest' ? 'active' : ''}`}
                onClick={() => setActiveMode('dest')}
              >
                <i className="fa-solid fa-flag-checkered" style={{ color: '#ef4444' }}></i> 2. Point d'Arrivée
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={locateUserGps}
                style={{ fontSize: '0.76rem', padding: '6px 12px', borderRadius: '9999px' }}
              >
                <i className="fa-solid fa-location-crosshairs" style={{ color: '#059669' }}></i> Ma position GPS
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={swapPoints}
                style={{ fontSize: '0.76rem', padding: '6px 10px', borderRadius: '9999px' }}
                title="Inverser Départ et Arrivée"
              >
                <i className="fa-solid fa-arrow-right-arrow-left"></i>
              </button>
            </div>
          </div>

          <div className="route-picker-map-wrap" style={{ position: 'relative' }}>
            <div ref={mapContainerRef} style={{ height: '360px', width: '100%', borderRadius: 'var(--radius-lg)' }}></div>
            <div
              style={{
                position: 'absolute',
                top: '12px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 1000,
                background: 'rgba(12,12,14,0.85)',
                color: '#ffffff',
                padding: '6px 16px',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                fontWeight: 700,
                pointerEvents: 'none',
                backdropFilter: 'blur(4px)',
                boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
              }}
            >
              {activeMode === 'origin' ? (
                <span>
                  <i className="fa-solid fa-location-dot" style={{ color: '#10b981' }}></i> Cliquez pour placer le <b>Point de Départ (Ramassage)</b>
                </span>
              ) : (
                <span>
                  <i className="fa-solid fa-flag-checkered" style={{ color: '#ef4444' }}></i> Cliquez pour placer le <b>Point d'Arrivée (Livraison)</b>
                </span>
              )}
            </div>
          </div>

          <div className="route-picker-summary-card">
            <div>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <i className="fa-solid fa-circle-dot"></i> Départ (Ramassage)
              </div>
              <div style={{ fontWeight: 900, fontSize: '0.95rem', color: '#0c0c0e', marginTop: '2px' }}>{origin.city}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)' }}>{origin.address}</div>
            </div>

            <div style={{ textAlign: 'center', padding: '0 12px', borderLeft: '1px dashed var(--oliv-gray-200)', borderRight: '1px dashed var(--oliv-gray-200)' }}>
              <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', fontWeight: 800, color: 'var(--oliv-gray-400)' }}>Distance Directe</div>
              <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#0c0c0e' }}>{distanceKm.toFixed(1)} km</div>
              <div style={{ fontSize: '0.7rem', color: '#059669', fontWeight: 800 }}>
                ≈ {Math.round(distanceKm * 0.95 + 25)} – {Math.round(distanceKm * 1.35 + 35)} DH
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
                <i className="fa-solid fa-flag-checkered"></i> Arrivée (Livraison)
              </div>
              <div style={{ fontWeight: 900, fontSize: '0.95rem', color: '#0c0c0e', marginTop: '2px' }}>{dest.city}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--oliv-gray-500)' }}>{dest.address}</div>
            </div>
          </div>
        </div>

        <div className="modal-footer" style={{ padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--oliv-gray-200)' }}>
          <button type="button" className="btn btn-outline" onClick={close} style={{ padding: '0.75rem 1.25rem' }}>
            Annuler
          </button>
          <button
            type="button"
            className="btn btn-black btn-lg"
            onClick={confirmRoute}
            style={{
              background: '#0c0c0e',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.9rem',
              padding: '0.85rem 1.75rem',
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
              cursor: 'pointer'
            }}
          >
            <i className="fa-solid fa-check-double"></i> Valider ce Trajet GPS (Remplir les Adresses)
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoutePickerModal;
