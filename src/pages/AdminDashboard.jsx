import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { INITIAL_DRIVERS, MOROCCAN_CITIES } from '../data/mockData';

export default function AdminDashboard() {
  const {
    currentUser,
    deliveries,
    openGpsTracking,
    openReceiptModal,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState('deliveries'); // 'deliveries' | 'drivers' | 'cities'
  const [filterCity, setFilterCity] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);

  // Filtered deliveries for moderation
  const filteredDeliveries = deliveries.filter(d => {
    if (filterCity && d.originCity !== filterCity && d.destCity !== filterCity) return false;
    if (filterStatus && d.status !== filterStatus) return false;
    return true;
  });

  // National Financial KPIs (Section 10 du cahier des charges v3.0)
  const totalDeliveries = deliveries.length;
  const inTransitCount = deliveries.filter(d => d.status === 'in_transit').length;
  const driversCount = INITIAL_DRIVERS.length;
  
  // Flux à distinguer impérativement (Section 10.1)
  const totalVolumeDH = deliveries.reduce((sum, d) => sum + (d.assignedPrice || d.budgetSuggested || 35), 0);
  const driverFundsDueDH = Math.round(deliveries.reduce((sum, d) => sum + (d.driverGain || Math.round((d.assignedPrice || d.budgetSuggested || 35) * 0.70)), 0));
  const olivRevenueDH = totalVolumeDH - driverFundsDueDH + (totalDeliveries * 3); // Comms + Frais de service
  const olivMarginDH = olivRevenueDH - (totalDeliveries * 1); // Déduction réserve support 1 DH

  // Map Setup for National Overview
  useEffect(() => {
    if (!mapRef.current || !window.L) return;

    if (!mapInstance.current) {
      mapInstance.current = window.L.map(mapRef.current, {
        zoomControl: true,
        attributionControl: false
      }).setView([31.7917, -7.0926], 6); // Centered on Morocco

      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 18
      }).addTo(mapInstance.current);
    }

    const map = mapInstance.current;
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const bounds = [];

    deliveries.forEach(del => {
      const origCoords = del.originCoords ? [del.originCoords.lat || del.originCoords[0], del.originCoords.lng || del.originCoords[1]] : null;
      if (origCoords) {
        const marker = window.L.marker(origCoords, {
          icon: window.L.divIcon({
            className: 'custom-admin-pin',
            html: `<div style="background:#0F172A; color:white; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 2px 6px rgba(0,0,0,0.3); font-size:10px;"><i class="fa-solid fa-box"></i></div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12]
          })
        }).bindPopup(`<b>${del.trackingNumber || del.id}</b>: ${del.itemType || del.packageTitle}<br/>${del.originCity} &rarr; ${del.destCity}`).addTo(map);
        markersRef.current.push(marker);
        bounds.push(origCoords);
      }

      if (del.status === 'in_transit' && del.currentGPS) {
        const cMarker = window.L.marker([del.currentGPS.lat, del.currentGPS.lng], {
          icon: window.L.divIcon({
            className: 'pulse-courier-pin',
            html: `<div style="background:#E11D48; color:white; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 0 10px rgba(225,29,72,0.6); font-size:11px;"><i class="fa-solid fa-motorcycle"></i></div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14]
          })
        }).bindPopup(`<b>Coursier en mouvement</b><br/>${del.currentGPS.currentStepText || 'En route'}`).addTo(map);
        markersRef.current.push(cMarker);
      }
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 8 });
    }
  }, [deliveries]);

  return (
    <div className="dashboard-page bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Admin Hero Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img 
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'} 
                alt="Admin Avatar" 
                className="w-20 h-20 rounded-2xl object-cover border-4 border-emerald-400 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 border-slate-900 shadow font-bold">
                <i className="fa-solid fa-lock"></i>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {currentUser?.name || 'Mohamed Benali'}
                </h1>
                <span className="badge badge-admin px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-400 text-slate-950">
                  <i className="fa-solid fa-shield-halved mr-1"></i> Superviseur National O'liv Maroc
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-1 flex items-center gap-4 flex-wrap">
                <span><i className="fa-solid fa-tower-broadcast mr-1.5 text-emerald-400"></i> Centre Opérationnel : Casablanca Technopark</span>
                <span><i className="fa-solid fa-signal mr-1.5 text-emerald-400"></i> Système 100% Opérationnel</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button 
              onClick={() => showToast('Export', 'Téléchargement du rapport national CSV...', 'info')}
              className="btn bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all w-full md:w-auto justify-center"
            >
              <i className="fa-solid fa-file-export text-emerald-400"></i>
              <span>Export Données Nationales</span>
            </button>
          </div>
        </div>

        {/* 4 National Financial KPIs Grid (Conforme Section 10 v3.0) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center text-xl">
              <i className="fa-solid fa-boxes-stacked"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{totalDeliveries}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Courses Logistiques</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-hand-holding-dollar"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-blue-700">{driverFundsDueDH.toLocaleString()} <span className="text-sm font-bold text-slate-400">DH</span></div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Fonds Tiers (Livreurs)</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-600">{olivRevenueDH.toLocaleString()} <span className="text-sm font-bold text-slate-400">DH</span></div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">CA Propre O'liv (Comms+Frais)</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{olivMarginDH.toLocaleString()} <span className="text-sm font-bold text-slate-400">DH</span></div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Marge Contributive Nette</div>
            </div>
          </div>
        </div>

        {/* National Live Coverage Map */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mb-8">
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <h3 className="font-bold text-slate-900 text-sm">Cartographie Globale Maroc — Flux & Satellites</h3>
            </div>
            <span className="text-xs text-slate-500">
              {deliveries.length} expéditions actives à travers les 12 régions
            </span>
          </div>
          <div 
            ref={mapRef} 
            style={{ height: '360px', width: '100%' }} 
            className="rounded-xl overflow-hidden border border-slate-200 z-0"
          />
        </div>

        {/* Tabs Control */}
        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveTab('deliveries')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'deliveries' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <i className="fa-solid fa-list-check"></i>
            <span>Modération & Supervision Colis ({deliveries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('drivers')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'drivers' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <i className="fa-solid fa-users-gear"></i>
            <span>Vérification Livreurs CIN ({driversCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('cities')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'cities' 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <i className="fa-solid fa-map-location-dot"></i>
            <span>Villes & Hubs ({MOROCCAN_CITIES.length})</span>
          </button>
        </div>

        {/* TAB 1: Deliveries Moderation Table */}
        {activeTab === 'deliveries' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Filters bar */}
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <select 
                  value={filterCity}
                  onChange={(e) => setFilterCity(e.target.value)}
                  className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="">Toutes les Villes</option>
                  {MOROCCAN_CITIES.map(c => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  ))}
                </select>

                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="">Tous les Statuts</option>
                  <option value="pending_offers">En attente d'offres</option>
                  <option value="in_transit">En cours GPS (In Transit)</option>
                  <option value="delivered">Livrées (Delivered)</option>
                </select>
              </div>

              <span className="text-xs text-slate-500 font-semibold">
                {filteredDeliveries.length} résultat(s) affiché(s)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4">Réf & Date</th>
                    <th className="py-3 px-4">Titre & Détail</th>
                    <th className="py-3 px-4">Trajet</th>
                    <th className="py-3 px-4">Expéditeur & Destinataire</th>
                    <th className="py-3 px-4">Tarif</th>
                    <th className="py-3 px-4">Statut</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDeliveries.map(del => (
                    <tr key={del.id} className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4">
                        <span className="font-mono font-bold text-slate-900 block">{del.trackingNumber || del.id}</span>
                        <span className="text-[11px] text-slate-400">{del.createdAt || "Aujourd'hui"}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <strong className="text-slate-800 block text-xs">{del.itemType || del.packageTitle}</strong>
                        <span className="text-[11px] text-slate-400">Taille : {del.size}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-slate-700 font-semibold">{del.originCity} &rarr; {del.destCity}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-slate-800 font-medium">De: {del.clientName}</div>
                        <div className="text-slate-500 text-[11px]">À: {del.recipientName} ({del.recipientPhone})</div>
                      </td>
                      <td className="py-3.5 px-4 font-black text-slate-900">
                        {del.assignedPrice || del.budgetSuggested} DH
                      </td>
                      <td className="py-3.5 px-4">
                        {del.status === 'in_transit' ? (
                          <span className="bg-rose-100 text-rose-800 font-bold px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide">
                            En Transit GPS
                          </span>
                        ) : del.status === 'delivered' ? (
                          <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide">
                            Livré
                          </span>
                        ) : (
                          <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wide">
                            En Attente
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openGpsTracking(del.id)}
                            className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 text-xs"
                            title="Suivre GPS"
                          >
                            <i className="fa-solid fa-satellite"></i>
                          </button>
                          <button
                            onClick={() => openReceiptModal(del.id)}
                            className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 text-xs"
                            title="Voir Reçu"
                          >
                            <i className="fa-solid fa-receipt"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: Certified Drivers */}
        {activeTab === 'drivers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INITIAL_DRIVERS.map(driver => (
              <div key={driver.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img src={driver.avatar} alt={driver.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-slate-200 shadow-sm" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">{driver.name}</h4>
                        <div className="text-xs text-slate-500">{driver.city}</div>
                        <div className="text-xs text-amber-500 font-bold mt-0.5">
                          <i className="fa-solid fa-star"></i> {driver.rating} ({driver.tripsCompleted || driver.reviewsCount} courses)
                        </div>
                      </div>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                      CIN OK
                    </span>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 text-xs space-y-1.5 text-slate-600 mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Véhicule :</span>
                      <strong className="text-slate-800 capitalize">{driver.vehicle}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Téléphone :</span>
                      <strong className="text-slate-800">{driver.phone}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Matricule :</span>
                      <strong className="text-slate-800 font-mono">{driver.vehiclePlate || '14-A-8942'}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <a 
                    href={`tel:${driver.phone}`} 
                    className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-phone"></i> Appeler
                  </a>
                  <button 
                    onClick={() => showToast('Dossier', `Dossier CIN de ${driver.name} certifié conforme`, 'info')}
                    className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-user-shield text-emerald-400"></i> Dossier CIN
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: Moroccan Cities */}
        {activeTab === 'cities' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 text-base mb-2">Villes & Hubs Couverts par O'liv Maroc</h3>
            <p className="text-xs text-slate-500 mb-6">Gestion des zones géographiques actives et des seuils tarifaires par ville.</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {MOROCCAN_CITIES.map((city, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center hover:border-emerald-400 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2 text-sm">
                    <i className="fa-solid fa-city"></i>
                  </div>
                  <strong className="text-xs text-slate-800 block">{city.name}</strong>
                  <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">
                    <i className="fa-solid fa-circle-dot text-[8px] mr-1"></i> Actif
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
