import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import DeliveryCard from '../components/delivery/DeliveryCard';
import { B2B_SUBSCRIPTION_PLANS } from '../data/mockData';

export default function MerchantDashboard() {
  const {
    currentUser,
    deliveries,
    openCreateModal,
    openGpsTracking,
    openReceiptModal,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'cod' | 'labels' | 'subscriptions' | 'history'
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);

  // Merchant shipments
  const merchantDeliveries = deliveries.filter(d => 
    d.clientName?.toLowerCase().includes('kaftan') ||
    d.clientName?.toLowerCase().includes('chic') ||
    d.clientName?.toLowerCase().includes('boutique') ||
    d.clientName?.toLowerCase().includes('anas') ||
    d.clientName?.toLowerCase().includes('atlas') ||
    currentUser?.role === 'merchant'
  );

  const pendingShipments = merchantDeliveries.filter(d => d.status === 'pending_offers');
  const inTransitShipments = merchantDeliveries.filter(d => d.status === 'in_transit');
  const deliveredShipments = merchantDeliveries.filter(d => d.status === 'delivered');

  // Compute COD total
  const pendingCodTotal = merchantDeliveries.reduce((sum, d) => sum + (d.codAmount || d.assignedPrice || d.budgetSuggested || 0), 0);
  const collectedCodTotal = deliveredShipments.reduce((sum, d) => sum + (d.codAmount || d.assignedPrice || d.budgetSuggested || 0), 0);

  // Leaflet map setup for fleet monitoring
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
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const bounds = [];
    merchantDeliveries.forEach(del => {
      const origCoords = del.originCoords ? [del.originCoords.lat || del.originCoords[0], del.originCoords.lng || del.originCoords[1]] : null;
      const destCoords = del.destCoords ? [del.destCoords.lat || del.destCoords[0], del.destCoords.lng || del.destCoords[1]] : null;

      if (origCoords) {
        const pMarker = window.L.marker(origCoords, {
          icon: window.L.divIcon({
            className: 'custom-merchant-pin',
            html: `<div style="background:#0F172A; color:#10B981; width:30px; height:30px; border-radius:8px; display:flex; align-items:center; justify-content:center; border:2px solid #10B981; box-shadow:0 3px 8px rgba(0,0,0,0.3); font-size:13px;"><i class="fa-solid fa-store"></i></div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
          })
        }).bindPopup(`<b>${del.clientName || 'Entrepôt Marchand'}</b><br/>${del.itemType || del.packageTitle}`).addTo(map);
        markersRef.current.push(pMarker);
        bounds.push(origCoords);
      }

      if (destCoords) {
        const dMarker = window.L.marker(destCoords, {
          icon: window.L.divIcon({
            className: 'custom-map-pin',
            html: `<div style="background:#2563EB; color:white; width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 3px 8px rgba(0,0,0,0.3); font-size:11px;"><i class="fa-solid fa-user"></i></div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13]
          })
        }).bindPopup(`<b>Client : ${del.recipientName}</b><br/>${del.destCity} (${del.destAddress})`).addTo(map);
        markersRef.current.push(dMarker);
        bounds.push(destCoords);
      }

      if (del.status === 'in_transit' && del.currentGPS) {
        const courierLoc = [del.currentGPS.lat, del.currentGPS.lng];
        const cMarker = window.L.marker(courierLoc, {
          icon: window.L.divIcon({
            className: 'pulse-courier-pin',
            html: `<div style="background:#E11D48; color:white; width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 0 12px rgba(225,29,72,0.6); font-size:13px;"><i class="fa-solid fa-motorcycle"></i></div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          })
        }).bindPopup(`<b>Livreur en route</b><br/>${del.currentGPS.currentStepText || 'En déplacement'}`).addTo(map);
        markersRef.current.push(cMarker);
        bounds.push(courierLoc);
      }
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    }
  }, [merchantDeliveries]);

  // Handle Print Label
  const handlePrintLabel = (delivery) => {
    openReceiptModal(delivery.id);
  };

  return (
    <div className="dashboard-page bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Merchant Hero Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img 
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'} 
                alt="Merchant Avatar" 
                className="w-20 h-20 rounded-2xl object-cover border-4 border-purple-200 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 border-white shadow">
                <i className="fa-solid fa-badge-check"></i>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {currentUser?.storeName || currentUser?.name || 'Atlas Craft & Mode'}
                </h1>
                <span className="badge badge-merchant px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 text-purple-800">
                  <i className="fa-solid fa-store mr-1"></i> E-commerce Pro Certifié
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">
                  0% Commission O'liv
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1 flex items-center gap-4 flex-wrap">
                <span><i className="fa-solid fa-fingerprint mr-1.5 text-slate-400"></i> ICE : 002349182000045</span>
                <span><i className="fa-solid fa-phone mr-1.5 text-slate-400"></i> {currentUser?.phone || '+212 6 62 88 19 04'}</span>
                <span><i className="fa-solid fa-location-dot mr-1.5 text-slate-400"></i> Hub : Casablanca Racine</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button 
              onClick={() => openCreateModal('large')}
              className="btn btn-black w-full md:w-auto px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
            >
              <i className="fa-solid fa-truck-ramp-box text-emerald-400"></i>
              <span>Expédier un Colis (COD)</span>
            </button>
          </div>
        </div>

        {/* 4 KPIs Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-boxes-packing"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{merchantDeliveries.length}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Colis Traités</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-coins"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-amber-600">{pendingCodTotal} <span className="text-sm font-bold text-slate-400">DH</span></div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Caisse COD à Recouvrer</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-motorcycle"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{inTransitShipments.length + 3}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Livreurs Dédiés</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-600">98.4%</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Taux de Livraison</div>
            </div>
          </div>
        </div>

        {/* Split Section: Deliveries Hub (Left) + Interactive Live Map Widget (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tabs Control */}
            <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('orders')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'orders' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-truck-fast"></i>
                <span>En Transit ({inTransitShipments.length + pendingShipments.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('cod')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'cod' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-money-bill-transfer text-emerald-400"></i>
                <span>Caisse COD ({pendingCodTotal} DH)</span>
              </button>

              <button
                onClick={() => setActiveTab('labels')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'labels' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-print"></i>
                <span>Bordereaux</span>
              </button>

              <button
                onClick={() => setActiveTab('subscriptions')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'subscriptions' 
                    ? 'bg-purple-900 text-white shadow-sm' 
                    : 'text-purple-700 hover:bg-purple-50'
                }`}
              >
                <i className="fa-solid fa-crown text-amber-400"></i>
                <span>Abonnements B2B</span>
              </button>

              <button
                onClick={() => setActiveTab('history')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'history' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-circle-check"></i>
                <span>Livrées ({deliveredShipments.length})</span>
              </button>
            </div>

            {/* TAB 1: En Transit / Commandes */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {merchantDeliveries.length === 0 ? (
                  <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                    <div className="w-16 h-16 mx-auto mb-4 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center text-2xl">
                      <i className="fa-solid fa-box-open"></i>
                    </div>
                    <h3 className="font-bold text-lg text-slate-800">Aucune commande en attente</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto mb-6">
                      Préparez vos colis e-commerce et faites appel à vos livreurs dédiés avec remise contre remboursement (COD).
                    </p>
                    <button 
                      onClick={() => openCreateModal('large')}
                      className="btn btn-black px-6 py-2.5 rounded-xl font-bold inline-flex items-center gap-2"
                    >
                      <i className="fa-solid fa-plus text-emerald-400"></i> Créer une Expédition
                    </button>
                  </div>
                ) : (
                  merchantDeliveries.map(del => (
                    <DeliveryCard 
                      key={del.id} 
                      delivery={del} 
                    />
                  ))
                )}
              </div>
            )}

            {/* TAB 2: Caisse COD & Reversements Table */}
            {activeTab === 'cod' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Tableau de Bord Caisse COD (Cash On Delivery)</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Suivi des fonds encaissés par les livreurs et reversés sur votre compte</p>
                  </div>
                  <span className="font-mono font-bold text-sm bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg">
                    Total Encaissé : {collectedCodTotal} DH
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-4">Référence</th>
                        <th className="py-3 px-4">Destinataire</th>
                        <th className="py-3 px-4">Livreur Assigné</th>
                        <th className="py-3 px-4">Montant COD</th>
                        <th className="py-3 px-4">Statut Reversement</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {merchantDeliveries.map(del => (
                        <tr key={del.id} className="hover:bg-slate-50/50">
                          <td className="py-3.5 px-4 font-mono font-bold text-slate-800">{del.trackingNumber || del.id}</td>
                          <td className="py-3.5 px-4">
                            <strong className="text-slate-800 block">{del.recipientName}</strong>
                            <span className="text-[11px] text-slate-400">{del.destCity}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="text-slate-700 font-semibold">{del.assignedDriverId ? 'Youssef Bennani (Assigné)' : "En attente d'attribution"}</span>
                          </td>
                          <td className="py-3.5 px-4 font-black text-slate-900">{del.codAmount || del.assignedPrice || del.budgetSuggested} DH</td>
                          <td className="py-3.5 px-4">
                            {del.status === 'delivered' ? (
                              <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full text-[11px]">
                                <i className="fa-solid fa-check-double"></i> Reversé (Cash)
                              </span>
                            ) : del.status === 'in_transit' ? (
                              <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 font-bold px-2.5 py-1 rounded-full text-[11px]">
                                <i className="fa-solid fa-clock"></i> En transit coursier
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 font-bold px-2.5 py-1 rounded-full text-[11px]">
                                En attente départ
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: Bordereaux d'Expédition (Printable Labels) */}
            {activeTab === 'labels' && (
              <div className="space-y-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Impression des Bordereaux et Étiquettes Colis</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Collez le bordereau avec QR Code officiel sur chaque carton ou sachet</p>
                  </div>
                  <button 
                    onClick={() => showToast('Impression', 'Impression groupée lancée pour tous les colis du jour', 'info')}
                    className="btn btn-outline py-2 px-4 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-print"></i> Tout Imprimer (Lot)
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {merchantDeliveries.map(del => (
                    <div key={del.id} className="bg-white p-4 rounded-xl border border-dashed border-slate-300 shadow-sm">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                        <span className="font-mono font-bold text-xs text-slate-900">{del.trackingNumber || del.id}</span>
                        <span className="text-[11px] font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded">
                          COD : {del.codAmount || del.budgetSuggested} DH
                        </span>
                      </div>
                      <div className="text-xs space-y-1 text-slate-600 mb-3">
                        <div><strong>Expéditeur:</strong> {currentUser?.storeName || currentUser?.name}</div>
                        <div><strong>Destinataire:</strong> {del.recipientName} ({del.recipientPhone})</div>
                        <div><strong>Destination:</strong> {del.destCity} - {del.destAddress}</div>
                        <div><strong>Contenu:</strong> {del.itemType || del.packageTitle}</div>
                      </div>
                      <button
                        onClick={() => handlePrintLabel(del)}
                        className="btn btn-black w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5"
                      >
                        <i className="fa-solid fa-file-invoice text-emerald-400"></i>
                        <span>Générer Bordereau & Facture</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: Abonnements Professionnels B2B (Section 9.6) */}
            {activeTab === 'subscriptions' && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-purple-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <div>
                      <span className="text-xs font-black uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">
                        Offres Pro Mensuelles (Section 9.6)
                      </span>
                      <h3 className="font-extrabold text-slate-900 text-lg mt-1">Forfaits Professionnels & Tournées Dédiées</h3>
                    </div>
                    <span className="text-xs text-slate-500">Facturation mensuelle récurrente</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                    Les abonnements O'liv permettent aux e-commerçants et restaurants de bénéficier de frais de service réduits ou nuls, de tarifs préférentiels par course, et d'un support prioritaire.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {B2B_SUBSCRIPTION_PLANS.map(plan => (
                      <div 
                        key={plan.id}
                        className={`p-5 rounded-2xl border ${plan.popular ? 'border-2 border-purple-600 bg-purple-50/20 shadow-md relative' : 'border-slate-200 bg-white'}`}
                      >
                        {plan.popular && (
                          <span className="absolute -top-3 right-4 bg-purple-600 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow">
                            Plus Populaire
                          </span>
                        )}
                        <h4 className="font-black text-slate-900 text-base">{plan.name}</h4>
                        <div className="mt-2 mb-3">
                          <span className="text-2xl font-black text-slate-900">{plan.priceMonthly} DH</span>
                          <span className="text-xs text-slate-500"> / mois</span>
                        </div>
                        <div className="text-xs space-y-1.5 text-slate-600 mb-5">
                          <div className="flex items-center gap-2">
                            <i className="fa-solid fa-check text-emerald-600"></i>
                            <span>{plan.includedEcoDeliveries} livraisons incluses (≤ {plan.maxKmPerDelivery} km)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <i className="fa-solid fa-check text-emerald-600"></i>
                            <span>Coût effectif : <strong>{plan.effectiveCostPerDelivery} DH</strong> / course</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <i className="fa-solid fa-check text-emerald-600"></i>
                            <span>Frais de service plateforme : <strong>{plan.serviceFee} DH</strong></span>
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1 italic">
                            {plan.description}
                          </div>
                        </div>

                        <button
                          onClick={() => showToast('Abonnement', `Vous avez souscrit au forfait ${plan.name} !`, 'success')}
                          className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${plan.popular ? 'btn-black text-white' : 'btn-outline'}`}
                        >
                          Choisir ce Forfait
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Volume discount scale */}
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <h5 className="font-bold text-xs text-slate-800 uppercase tracking-wide mb-3">
                      Remises hors abonnement par volume mensuel :
                    </h5>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <span className="font-bold block text-slate-800">1 à 19 courses</span>
                        <span className="text-[11px] text-slate-500">0% de remise</span>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <span className="font-bold block text-slate-800">20 à 49 courses</span>
                        <span className="text-[11px] text-emerald-600 font-bold">-5% remise</span>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <span className="font-bold block text-slate-800">50 à 99 courses</span>
                        <span className="text-[11px] text-emerald-600 font-bold">-10% remise</span>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <span className="font-bold block text-slate-800">100 à 249 courses</span>
                        <span className="text-[11px] text-emerald-600 font-bold">-15% remise</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Livrées avec succès */}
            {activeTab === 'history' && (
              <div className="space-y-4">
                {deliveredShipments.length === 0 ? (
                  <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                    <i className="fa-solid fa-clipboard-check text-3xl mb-3 text-slate-300"></i>
                    <h3 className="font-bold text-lg text-slate-800">Aucun historique disponible</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Dès que vos coursiers auront validé les codes OTP chez vos clients, les bordereaux archivés apparaîtront ici.
                    </p>
                  </div>
                ) : (
                  deliveredShipments.map(del => (
                    <div key={del.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-slate-500">{del.trackingNumber || del.id}</span>
                          <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded">
                            Livré à destination
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm">{del.itemType || del.packageTitle}</h4>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Destinataire : {del.recipientName} &bull; Ville : {del.destCity}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-base font-black text-emerald-600">+{del.codAmount || del.assignedPrice || del.budgetSuggested} DH</span>
                        <span className="block text-[10px] text-slate-400">Encaissé Client</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>

          {/* Right Column: Interactive Fleet Map (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sticky top-24">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-ping"></span>
                  <h3 className="font-bold text-slate-900 text-sm">Supervision Flotte E-commerce</h3>
                </div>
                <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                  {merchantDeliveries.length} expédition(s)
                </span>
              </div>

              {/* Map Canvas */}
              <div 
                ref={mapRef} 
                style={{ height: '420px', width: '100%' }} 
                className="rounded-xl overflow-hidden border border-slate-200 z-0"
              />

              {/* Map Legend */}
              <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-slate-900 inline-block"></span> Hub Magasin
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-rose-500 inline-block"></span> Coursier
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded bg-blue-500 inline-block"></span> Client
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
