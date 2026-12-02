import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DeliveryCard from '../components/delivery/DeliveryCard';

export default function ClientDashboard() {
  const {
    currentUser,
    deliveries,
    openCreateModal,
    openGpsTracking,
    openOffersModal,
    openReceiptModal,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState('active'); // 'active' | 'offers' | 'history' | 'addresses'
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);

  // Client's deliveries from mockData / state
  const myDeliveries = deliveries.filter(d => 
    !currentUser || 
    currentUser.role === 'client' ||
    d.clientName === currentUser?.name ||
    d.clientPhone === currentUser?.phone ||
    d.clientName?.toLowerCase().includes('mehdi') ||
    true // display user shipments
  );

  const activeDeliveries = myDeliveries.filter(d => d.status === 'in_transit' || d.status === 'pending_offers');
  const deliveriesWithOffers = myDeliveries.filter(d => (d.offers?.length || 0) > 0 && d.status === 'pending_offers');
  const deliveredHistory = myDeliveries.filter(d => d.status === 'delivered');

  // Compute KPIs
  const totalActive = activeDeliveries.length;
  const totalOffers = myDeliveries.reduce((acc, d) => acc + (d.offers?.length || 0), 0);
  const totalDelivered = deliveredHistory.length;
  const codToPrepare = activeDeliveries.reduce((sum, d) => sum + (d.assignedPrice || d.budgetSuggested || 0), 0);

  // Quick address book mock
  const [addressBook, setAddressBook] = useState([
    { id: 1, label: 'Domicile (Appartement)', city: 'Casablanca', address: '12 Bd Zerktouni, Étage 3, Gauthier', phone: '+212 661-123456' },
    { id: 2, label: 'Bureau (Siège)', city: 'Casablanca', address: 'Tour Habous, Bd d\'Anfa, 5ème étage', phone: '+212 522-987654' },
    { id: 3, label: 'Parents (Maison)', city: 'Rabat', address: '45 Avenue Allal Ben Abdallah, Agdal', phone: '+212 663-789012' }
  ]);

  // Leaflet map setup for tracking active deliveries
  useEffect(() => {
    if (!mapRef.current || !window.L) return;

    if (!mapInstance.current) {
      mapInstance.current = window.L.map(mapRef.current, {
        zoomControl: true,
        attributionControl: false
      }).setView([33.5731, -7.5898], 11);

      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
      }).addTo(mapInstance.current);
    }

    const map = mapInstance.current;

    // Clear old markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const bounds = [];
    activeDeliveries.forEach(del => {
      const origCoords = del.originCoords ? [del.originCoords.lat || del.originCoords[0], del.originCoords.lng || del.originCoords[1]] : null;
      const destCoords = del.destCoords ? [del.destCoords.lat || del.destCoords[0], del.destCoords.lng || del.destCoords[1]] : null;

      if (origCoords) {
        const pMarker = window.L.marker(origCoords, {
          icon: window.L.divIcon({
            className: 'custom-map-pin',
            html: `<div style="background:#0F172A; color:white; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 3px 8px rgba(0,0,0,0.3); font-size:12px;"><i class="fa-solid fa-box"></i></div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14]
          })
        }).bindPopup(`<b>${del.originCity}</b>: ${del.itemType || del.packageTitle}`).addTo(map);
        markersRef.current.push(pMarker);
        bounds.push(origCoords);
      }

      if (destCoords) {
        const dMarker = window.L.marker(destCoords, {
          icon: window.L.divIcon({
            className: 'custom-map-pin',
            html: `<div style="background:#16A34A; color:white; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 3px 8px rgba(0,0,0,0.3); font-size:12px;"><i class="fa-solid fa-location-dot"></i></div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14]
          })
        }).bindPopup(`<b>${del.destCity}</b>: Vers ${del.recipientName || 'Destinataire'}`).addTo(map);
        markersRef.current.push(dMarker);
        bounds.push(destCoords);
      }

      // Live driver location if in transit
      if (del.status === 'in_transit' && del.currentGPS) {
        const curMarker = window.L.marker([del.currentGPS.lat, del.currentGPS.lng], {
          icon: window.L.divIcon({
            className: 'pulse-courier-pin',
            html: `<div style="background:#E11D48; color:white; width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:3px solid white; box-shadow:0 0 15px rgba(225,29,72,0.6); font-size:14px;"><i class="fa-solid fa-motorcycle"></i></div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17]
          })
        }).bindPopup(`<b>Livreur O'liv en mouvement</b><br/>${del.currentGPS.currentSpeed || '80 km/h'}`).addTo(map);
        markersRef.current.push(curMarker);
        bounds.push([del.currentGPS.lat, del.currentGPS.lng]);
      }
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    }
  }, [activeDeliveries]);

  return (
    <div className="dashboard-page bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* User Hero Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img 
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'} 
                alt="Avatar" 
                className="w-20 h-20 rounded-2xl object-cover border-4 border-emerald-100 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 border-white shadow">
                <i className="fa-solid fa-check"></i>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Bonjour, {currentUser?.name || 'Mehdi Alami'}
                </h1>
                <span className="badge badge-client px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800">
                  <i className="fa-solid fa-shield-halved mr-1"></i> Particulier Vérifié
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1 flex items-center gap-4 flex-wrap">
                <span><i className="fa-solid fa-phone mr-1.5 text-slate-400"></i> {currentUser?.phone || '+212 6 61 12 34 56'}</span>
                <span><i className="fa-solid fa-location-dot mr-1.5 text-slate-400"></i> {currentUser?.city || 'Casablanca'}</span>
                <span><i className="fa-solid fa-calendar-check mr-1.5 text-slate-400"></i> Membre depuis Janvier 2025</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button 
              onClick={() => openCreateModal('medium')}
              className="btn btn-black w-full md:w-auto px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
            >
              <i className="fa-solid fa-plus-circle text-emerald-400"></i>
              <span>Publier une Course</span>
            </button>
          </div>
        </div>

        {/* 1-Shipment Free Rule Alert Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-start gap-4 text-amber-900">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 text-lg">
            <i className="fa-solid fa-circle-exclamation"></i>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm">Règle Particulier : 1 Course Active Simultanée</h4>
            <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
              Pour garantir la meilleure sécurité et disponibilité des coursiers, un compte Particulier peut publier 1 livraison à la fois. Vous expédiez du e-commerce ou des colis en masse ? 
              <Link to="/merchant-dashboard" className="font-bold underline ml-1 hover:text-amber-950">
                Passez au Compte Marchand Pro (Multi-colis illimité & COD)
              </Link>
            </p>
          </div>
        </div>

        {/* 4 KPIs Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-box-open"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{totalActive}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Courses Actives</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-handshake-simple"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{totalOffers}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Offres Reçues</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{totalDelivered}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Colis Livrés</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-money-bill-wave"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{codToPrepare} <span className="text-sm font-bold text-slate-400">DH</span></div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Budget en cours</div>
            </div>
          </div>
        </div>

        {/* Split Section: Deliveries Hub (Left) + Interactive Live Map Widget (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Column: Tabs & Content (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tabs Control */}
            <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('active')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'active' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-truck-fast"></i>
                <span>En Cours ({activeDeliveries.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('offers')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'offers' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-gavel"></i>
                <span>Propositions ({deliveriesWithOffers.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('history')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'history' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-clock-rotate-left"></i>
                <span>Historique ({deliveredHistory.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('addresses')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'addresses' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-address-book"></i>
                <span>Adresses</span>
              </button>
            </div>

            {/* Tab 1: Active Deliveries */}
            {activeTab === 'active' && (
              <div className="space-y-4">
                {activeDeliveries.length === 0 ? (
                  <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                    <div className="w-16 h-16 mx-auto mb-4 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-2xl">
                      <i className="fa-solid fa-box-archive"></i>
                    </div>
                    <h3 className="font-bold text-lg text-slate-800">Aucune course en cours</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto mb-6">
                      Vous n'avez aucun colis en transit pour le moment. Besoin d'envoyer un pli, un document urgent ou une commande ?
                    </p>
                    <button 
                      onClick={() => openCreateModal('medium')}
                      className="btn btn-black px-6 py-2.5 rounded-xl font-bold inline-flex items-center gap-2"
                    >
                      <i className="fa-solid fa-plus text-emerald-400"></i> Publier Maintenant
                    </button>
                  </div>
                ) : (
                  activeDeliveries.map(del => (
                    <DeliveryCard 
                      key={del.id} 
                      delivery={del} 
                    />
                  ))
                )}
              </div>
            )}

            {/* Tab 2: Offers Received */}
            {activeTab === 'offers' && (
              <div className="space-y-4">
                {deliveriesWithOffers.length === 0 ? (
                  <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                    <div className="w-16 h-16 mx-auto mb-4 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-2xl">
                      <i className="fa-solid fa-radar"></i>
                    </div>
                    <h3 className="font-bold text-lg text-slate-800">Aucune enchère en attente</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Les coursiers disponibles à proximité vous feront une proposition sous 2 à 5 minutes après publication.
                    </p>
                  </div>
                ) : (
                  deliveriesWithOffers.map(del => (
                    <div key={del.id} className="bg-white p-5 rounded-2xl border-2 border-emerald-500 shadow-md">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded">
                          {del.trackingNumber || del.id}
                        </span>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full animate-pulse">
                          <i className="fa-solid fa-gavel mr-1"></i> {del.offers.length} offre(s) reçue(s)
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1">{del.itemType || del.packageTitle}</h4>
                      <p className="text-xs text-slate-500 mb-4">
                        {del.originCity} ({del.originAddress}) &rarr; {del.destCity} ({del.destAddress})
                      </p>
                      
                      {/* Driver offer mini preview */}
                      <div className="space-y-2 mb-4">
                        {del.offers.map((offer, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                            <div className="flex items-center gap-3">
                              <img src={offer.driverAvatar} alt={offer.driverName} className="w-9 h-9 rounded-full object-cover" />
                              <div>
                                <div className="text-xs font-bold text-slate-800">{offer.driverName}</div>
                                <div className="text-[11px] text-slate-400">
                                  <i className="fa-solid fa-star text-amber-400"></i> {offer.driverRating} &bull; {offer.vehicle} &bull; Arrivée ~{offer.eta}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-black text-emerald-600">{offer.price} DH</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => openOffersModal(del.id)}
                        className="btn btn-black w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2"
                      >
                        <i className="fa-solid fa-sliders text-emerald-400"></i>
                        <span>Examiner & Négocier les Offres</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Tab 3: History & Receipts */}
            {activeTab === 'history' && (
              <div className="space-y-4">
                {deliveredHistory.length === 0 ? (
                  <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                    <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center text-2xl">
                      <i className="fa-solid fa-receipt"></i>
                    </div>
                    <h3 className="font-bold text-lg text-slate-800">Aucun historique d'expédition</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Vos factures et bordereaux archivés apparaîtront ici dès que vos premières courses seront terminées.
                    </p>
                  </div>
                ) : (
                  deliveredHistory.map(del => (
                    <div key={del.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-slate-500">{del.trackingNumber || del.id}</span>
                          <span className="bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded font-bold">
                            Livré avec succès
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm">{del.itemType || del.packageTitle}</h4>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {del.originCity} &rarr; {del.destCity} &bull; Réceptionnaire : {del.recipientName}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="text-right hidden sm:block mr-2">
                          <span className="text-sm font-black text-slate-800">{del.assignedPrice || del.budgetSuggested} DH</span>
                          <span className="block text-[10px] text-emerald-600 font-bold">Réglé Cash</span>
                        </div>
                        <button
                          onClick={() => openReceiptModal(del.id)}
                          className="btn btn-outline py-2 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                        >
                          <i className="fa-solid fa-file-invoice text-slate-600"></i> Reçu
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Tab 4: Address Book */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-900">Mes Lieux Fréquents</h3>
                    <button 
                      onClick={() => showToast('Succès', 'Ajout d\'adresse enregistré !', 'success')}
                      className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                    >
                      <i className="fa-solid fa-plus"></i> Ajouter une adresse
                    </button>
                  </div>

                  <div className="space-y-3">
                    {addressBook.map(addr => (
                      <div key={addr.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 text-sm mt-0.5">
                            <i className="fa-solid fa-location-dot"></i>
                          </div>
                          <div>
                            <div className="font-bold text-sm text-slate-900">{addr.label}</div>
                            <div className="text-xs text-slate-600 mt-0.5">{addr.address}</div>
                            <div className="text-[11px] text-slate-400 mt-1">
                              <i className="fa-solid fa-phone mr-1"></i> {addr.phone}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            setAddressBook(prev => prev.filter(a => a.id !== addr.id));
                            showToast('Info', 'Adresse supprimée', 'info');
                          }}
                          className="text-slate-400 hover:text-rose-600 text-xs p-1"
                        >
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Live GPS Leaflet Map Preview (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sticky top-24">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <h3 className="font-bold text-slate-900 text-sm">Radar Satellite O'liv Maroc</h3>
                </div>
                <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                  {activeDeliveries.length} actif(s)
                </span>
              </div>

              {/* Map Canvas */}
              <div 
                ref={mapRef} 
                style={{ height: '420px', width: '100%' }} 
                className="rounded-xl overflow-hidden border border-slate-200 z-0"
              />

              {/* Map Footer Info */}
              <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <i className="fa-solid fa-satellite text-emerald-600"></i>
                  <span>Télémétrie en temps réel</span>
                </div>
                {activeDeliveries[0] && (
                  <button 
                    onClick={() => openGpsTracking(activeDeliveries[0].id)}
                    className="font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                  >
                    Ouvrir Grand Écran &rarr;
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
