import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export default function DriverDashboard() {
  const {
    currentUser,
    deliveries,
    openBiddingModal,
    openGpsTracking,
    completeDeliveryWithOtp,
    showToast
  } = useApp();

  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('opportunities'); // 'opportunities' | 'my_bids' | 'history'
  const [otpInput, setOtpInput] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);

  // Driver details
  const driverName = currentUser?.name || 'Youssef Bennani';
  const driverPhone = currentUser?.phone || '+212 6 61 45 89 23';

  // Active mission assigned to this driver
  const activeMission = deliveries.find(
    d => (d.assignedDriverId === 'drv_1' || d.assignedDriverId === currentUser?.id || d.status === 'in_transit')
  );

  // Available opportunities (pending deliveries open to bidding)
  const availableOpportunities = deliveries.filter(d => d.status === 'pending_offers');

  // Deliveries where driver placed a bid
  const myBidsDeliveries = deliveries.filter(d => 
    d.offers?.some(o => o.driverName?.toLowerCase().includes('youssef') || o.driverId === 'drv_1')
  );

  // Delivered history
  const historyDeliveries = deliveries.filter(d => d.status === 'delivered').slice(0, 5);

  // KPIs
  const todayEarnings = 340;
  const activeCoursesCount = activeMission ? 1 : 0;
  const totalBidsCount = myBidsDeliveries.length;
  const driverRating = currentUser?.rating || 4.9;

  // Handle OTP Completion
  const handleVerifyOtp = () => {
    if (!activeMission) return;
    if (!otpInput || otpInput.trim().length < 4) {
      showToast('Attention', 'Veuillez saisir le code OTP à 4 chiffres fourni par le client', 'warning');
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      const success = completeDeliveryWithOtp(activeMission.id, otpInput.trim());
      setIsVerifying(false);
      if (success) {
        setOtpInput('');
      }
    }, 600);
  };

  // Map Setup
  useEffect(() => {
    if (!mapRef.current || !window.L) return;

    if (!mapInstance.current) {
      mapInstance.current = window.L.map(mapRef.current, {
        zoomControl: true,
        attributionControl: false
      }).setView([33.5731, -7.5898], 12);

      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
      }).addTo(mapInstance.current);
    }

    const map = mapInstance.current;
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const bounds = [];

    // Current driver location (Casablanca center)
    const driverLoc = [33.5890, -7.6038];
    const dMarker = window.L.marker(driverLoc, {
      icon: window.L.divIcon({
        className: 'pulse-courier-pin',
        html: `<div style="background:#0F172A; color:#10B981; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:3px solid #10B981; box-shadow:0 0 15px rgba(16,185,129,0.7); font-size:16px;"><i class="fa-solid fa-motorcycle"></i></div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      })
    }).bindPopup(`<b>Vous êtes ici</b><br/>${isOnline ? 'En ligne — Prêt pour les courses' : 'Hors ligne'}`).addTo(map);
    markersRef.current.push(dMarker);
    bounds.push(driverLoc);

    // Nearby pending opportunities
    availableOpportunities.forEach(opp => {
      const origCoords = opp.originCoords ? [opp.originCoords.lat || opp.originCoords[0], opp.originCoords.lng || opp.originCoords[1]] : null;
      if (origCoords) {
        const oppMarker = window.L.marker(origCoords, {
          icon: window.L.divIcon({
            className: 'custom-opp-pin',
            html: `<div style="background:#16A34A; color:white; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 3px 6px rgba(0,0,0,0.3); font-size:11px; font-weight:bold;">${opp.budgetSuggested || opp.price}DH</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14]
          })
        }).bindPopup(`<b>${opp.itemType || opp.packageTitle}</b><br/>${opp.originAddress} &rarr; ${opp.destAddress}<br/><b>Budget Client : ${opp.budgetSuggested} DH</b>`).addTo(map);
        markersRef.current.push(oppMarker);
        bounds.push(origCoords);
      }
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    }
  }, [availableOpportunities, isOnline]);

  return (
    <div className="dashboard-page bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Driver Hero Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img 
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'} 
                alt="Driver Avatar" 
                className="w-20 h-20 rounded-2xl object-cover border-4 border-slate-900 shadow-md"
              />
              <span className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 border-white shadow ${isOnline ? 'bg-emerald-500 text-white' : 'bg-slate-400 text-white'}`}>
                <i className={`fa-solid ${isOnline ? 'fa-signal' : 'fa-moon'}`}></i>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {driverName}
                </h1>
                <span className="badge badge-driver px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-900 text-emerald-400">
                  <i className="fa-solid fa-id-card mr-1"></i> Livreur Agréé CIN
                </span>
                <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <i className="fa-solid fa-star text-amber-500"></i> {driverRating} / 5.0 (184 avis)
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1 flex items-center gap-4 flex-wrap">
                <span><i className="fa-solid fa-motorcycle mr-1.5 text-slate-400"></i> {currentUser?.vehicle || 'Kangoo Express'}</span>
                <span><i className="fa-solid fa-phone mr-1.5 text-slate-400"></i> {driverPhone}</span>
                <span><i className="fa-solid fa-location-dot mr-1.5 text-slate-400"></i> Zone : Casablanca & Grand Casa</span>
              </p>
            </div>
          </div>

          {/* Online / Offline Switcher */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-3 bg-slate-100 px-4 py-2.5 rounded-2xl border border-slate-200">
              <span className="text-xs font-bold text-slate-700">
                {isOnline ? 'EN SERVICE (DISPONIBLE)' : 'HORS LIGNE (PAUSE)'}
              </span>
              <button 
                onClick={() => {
                  setIsOnline(!isOnline);
                  showToast('Statut', isOnline ? 'Vous êtes maintenant hors ligne' : 'Vous êtes en ligne ! Prêt à recevoir des courses', isOnline ? 'info' : 'success');
                }}
                className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none ${isOnline ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <span 
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${isOnline ? 'translate-x-8' : 'translate-x-1'}`} 
                />
              </button>
            </div>
          </div>
        </div>

        {/* ACTIVE MISSION CARD (If in transit or assigned) */}
        {activeMission && (
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl mb-8 border border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <span className="bg-emerald-500 text-slate-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider animate-pulse flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-950"></span> Course En Cours
                  </span>
                  <span className="font-mono text-xs text-slate-400">{activeMission.trackingNumber || activeMission.id}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white">{activeMission.itemType || activeMission.packageTitle}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300 pt-2">
                  <div className="flex items-start gap-2">
                    <i className="fa-solid fa-circle-dot text-emerald-400 mt-1"></i>
                    <div>
                      <span className="text-slate-400 block">Ramassage :</span>
                      <strong className="text-white text-sm">{activeMission.originCity}</strong> — {activeMission.originAddress}
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <i className="fa-solid fa-location-dot text-rose-400 mt-1"></i>
                    <div>
                      <span className="text-slate-400 block">Livraison :</span>
                      <strong className="text-white text-sm">{activeMission.destCity}</strong> — {activeMission.destAddress}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2 text-xs flex-wrap">
                  <span className="bg-white/10 px-3 py-1 rounded-lg">
                    <i className="fa-solid fa-user mr-1 text-slate-300"></i> Client : <strong>{activeMission.clientName}</strong>
                  </span>
                  <span className="bg-white/10 px-3 py-1 rounded-lg">
                    <i className="fa-solid fa-box mr-1 text-slate-300"></i> Colis : <strong>{activeMission.size}</strong>
                  </span>
                  <span className="bg-emerald-500/20 text-emerald-300 font-bold px-3 py-1 rounded-lg border border-emerald-500/30">
                    <i className="fa-solid fa-money-bill mr-1"></i> À encaisser : <strong>{activeMission.assignedPrice || activeMission.budgetSuggested} DH Cash</strong>
                  </span>
                </div>
              </div>

              {/* OTP Validation Box */}
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl w-full lg:w-80 flex-shrink-0">
                <div className="text-xs font-bold text-slate-300 mb-2 flex items-center justify-between">
                  <span>VALIDATION PAR CODE OTP</span>
                  <span className="text-emerald-400 text-[10px]">Démo: {activeMission.otpCode || '4829'}</span>
                </div>
                <div className="flex gap-2 mb-3">
                  <input 
                    type="text" 
                    maxLength={4}
                    placeholder="Ex: 4829" 
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-center text-lg font-mono tracking-widest text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                  />
                  <button 
                    onClick={handleVerifyOtp}
                    disabled={isVerifying}
                    className="btn bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 py-2 rounded-xl text-xs flex items-center justify-center transition-all disabled:opacity-50"
                  >
                    {isVerifying ? <i className="fa-solid fa-spinner fa-spin"></i> : 'Valider'}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => openGpsTracking(activeMission.id)}
                    className="flex-1 py-2 px-3 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <i className="fa-solid fa-location-arrow text-emerald-400"></i> Suivre GPS
                  </button>
                  <a 
                    href={`tel:${activeMission.recipientPhone || activeMission.clientPhone}`}
                    className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold flex items-center justify-center"
                    title="Appeler le client"
                  >
                    <i className="fa-solid fa-phone"></i>
                  </a>
                  <a 
                    href={`https://wa.me/${(activeMission.recipientPhone || activeMission.clientPhone || '').replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center justify-center"
                    title="WhatsApp"
                  >
                    <i className="fa-brands fa-whatsapp"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4 KPIs Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-wallet"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{todayEarnings} <span className="text-sm font-bold text-slate-400">DH</span></div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Gains du Jour (Cash)</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-route"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{activeCoursesCount}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Mission en cours</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-paper-plane"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{totalBidsCount}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Enchères Posées</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl">
              <i className="fa-solid fa-percentage"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-600">0% <span className="text-xs font-bold text-slate-500">Commission</span></div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Vous gardez 100%</div>
            </div>
          </div>
        </div>

        {/* Split Section: Driver Job Feed (Left) + Interactive Heatmap / Radar (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tabs */}
            <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('opportunities')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'opportunities' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-bolt text-amber-400"></i>
                <span>Disponibles ({availableOpportunities.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('my_bids')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'my_bids' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <i className="fa-solid fa-gavel"></i>
                <span>Mes Enchères ({myBidsDeliveries.length})</span>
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
                <span>Historique ({historyDeliveries.length})</span>
              </button>
            </div>

            {/* TAB 1: Opportunités */}
            {activeTab === 'opportunities' && (
              <div className="space-y-4">
                {!isOnline ? (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center text-amber-900">
                    <i className="fa-solid fa-moon text-3xl mb-3 text-amber-500"></i>
                    <h3 className="font-bold text-lg">Vous êtes actuellement Hors Ligne</h3>
                    <p className="text-xs text-amber-700 max-w-md mx-auto mt-1 mb-4">
                      Activez le statut "En Service" en haut pour voir les courses disponibles en temps réel autour de votre position.
                    </p>
                    <button 
                      onClick={() => setIsOnline(true)}
                      className="btn bg-emerald-600 text-white px-5 py-2 rounded-xl text-xs font-bold"
                    >
                      Passer En Service
                    </button>
                  </div>
                ) : availableOpportunities.length === 0 ? (
                  <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                    <div className="w-16 h-16 mx-auto mb-4 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-2xl">
                      <i className="fa-solid fa-radar animate-spin"></i>
                    </div>
                    <h3 className="font-bold text-lg text-slate-800">Scan des courses en cours...</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Dès qu'un client ou un marchand publie une expédition dans votre zone, elle apparaîtra instantanément ici avec un signal sonore.
                    </p>
                  </div>
                ) : (
                  availableOpportunities.map(opp => (
                    <div key={opp.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-300 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded">
                            {opp.trackingNumber || opp.id}
                          </span>
                          <span className="text-xs text-slate-400">
                            <i className="fa-regular fa-clock mr-1"></i> {opp.createdAt || 'Il y a 5 min'}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-slate-400 block">Budget Client :</span>
                          <span className="text-lg font-black text-emerald-600">{opp.budgetSuggested} DH</span>
                        </div>
                      </div>

                      <h4 className="font-bold text-slate-900 text-base mb-2">{opp.itemType || opp.packageTitle}</h4>

                      {/* Route Path */}
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2 text-xs mb-4">
                        <div className="flex items-start gap-2">
                          <i className="fa-solid fa-circle-dot text-emerald-500 mt-0.5"></i>
                          <div>
                            <strong className="text-slate-800">{opp.originCity}</strong> : {opp.originAddress}
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <i className="fa-solid fa-location-dot text-rose-500 mt-0.5"></i>
                          <div>
                            <strong className="text-slate-800">{opp.destCity}</strong> : {opp.destAddress}
                          </div>
                        </div>
                      </div>

                      {/* Meta badges & Action button */}
                      <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-semibold">
                            <i className="fa-solid fa-box mr-1 text-slate-400"></i> {opp.size}
                          </span>
                          <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-semibold">
                            <i className="fa-solid fa-weight-hanging mr-1 text-slate-400"></i> {opp.weight || '3 kg'}
                          </span>
                          {opp.fragile && (
                            <span className="text-xs bg-rose-50 text-rose-600 px-2 py-1 rounded-lg font-bold">
                              <i className="fa-solid fa-wine-glass mr-1"></i> Fragile
                            </span>
                          )}
                        </div>

                        <button 
                          onClick={() => openBiddingModal(opp.id)}
                          className="btn btn-black py-2.5 px-5 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-slate-800"
                        >
                          <i className="fa-solid fa-gavel text-emerald-400"></i> Proposer mon Tarif
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 2: Mes propositions envoyées */}
            {activeTab === 'my_bids' && (
              <div className="space-y-4">
                {myBidsDeliveries.length === 0 ? (
                  <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                    <i className="fa-solid fa-gavel text-3xl mb-3 text-slate-300"></i>
                    <h3 className="font-bold text-lg text-slate-800">Aucune offre envoyée</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                      Consultez les courses disponibles et proposez votre tarif pour être sélectionné par les clients.
                    </p>
                  </div>
                ) : (
                  myBidsDeliveries.map(del => {
                    const myOffer = del.offers?.find(o => o.driverName?.toLowerCase().includes('youssef') || o.driverId === 'drv_1');
                    return (
                      <div key={del.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-bold text-slate-500">{del.trackingNumber || del.id}</span>
                            <span className="text-xs bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded">
                              En attente de réponse client
                            </span>
                          </div>
                          <h4 className="font-bold text-slate-900 text-sm">{del.itemType || del.packageTitle}</h4>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {del.originCity} &rarr; {del.destCity}
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs text-slate-400 block">Votre Devis :</span>
                          <span className="text-lg font-black text-slate-900">{myOffer?.price || del.budgetSuggested} DH</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* TAB 3: Historique des courses */}
            {activeTab === 'history' && (
              <div className="space-y-4">
                {historyDeliveries.map(del => (
                  <div key={del.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-slate-500">{del.trackingNumber || del.id}</span>
                        <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded">
                          Livré avec succès
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm">{del.itemType || del.packageTitle}</h4>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {del.originCity} &rarr; {del.destCity} &bull; Client: {del.clientName}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-black text-emerald-600">+{del.assignedPrice || del.budgetSuggested} DH</span>
                      <span className="block text-[10px] text-slate-400">Encaissé Cash</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Right Column: Radar Leaflet Map (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sticky top-24">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <h3 className="font-bold text-slate-900 text-sm">Radar Fret Casablanca</h3>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {availableOpportunities.length} course(s) dispo
                </span>
              </div>

              {/* Map Canvas */}
              <div 
                ref={mapRef} 
                style={{ height: '440px', width: '100%' }} 
                className="rounded-xl overflow-hidden border border-slate-200 z-0"
              />

              {/* Map footer info */}
              <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-circle text-emerald-500 text-[10px]"></i>
                  Pins verts = Colis prêts à être pris
                </span>
                <span className="font-bold text-slate-900">Rayon : 15 km</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
