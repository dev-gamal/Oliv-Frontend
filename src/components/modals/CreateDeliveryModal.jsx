import { useState, useMemo } from 'react';
import { Check, CheckCircle2, Clock, MapPin, PackageCheck, Receipt, Shield, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useDeliveries } from '../../hooks/useDeliveries';
import { useModals, useToastActions } from '../../hooks/useUI';
import { getDefaultAvatar } from '../../constants';
import {
  MOROCCAN_CITIES,
  DEMAND_TYPES,
  VEHICLE_CONFIGS,
  PAID_OPTIONS,
  calculateV3DeliveryPrice,
} from '../../data/mockData';
import AppIcon from '../common/AppIcon';
import { RoutePickerModal } from './RoutePickerModal';

function nextOrderRef() {
  return `CMD-${Math.floor(100 + Math.random() * 900)}`;
}

export const CreateDeliveryModal = () => {
  const { user: currentUser } = useAuth();
  const { addDelivery } = useDeliveries();
  const { modalState, closeAllModals, openRoutePickerModal } = useModals();
  const { showToast } = useToastActions();

  const isOpen = modalState.create;

  const [demandType, setDemandType] = useState('colis');
  const [orderRef, setOrderRef] = useState('');
  const [isReady, setIsReady] = useState(true);

  const [originCity, setOriginCity] = useState('Casablanca');
  const [originAddress, setOriginAddress] = useState('Maârif, Rue Ahmed El Majjati');
  const [originCoords, setOriginCoords] = useState({ lat: 33.5731, lng: -7.5898 });

  const [destCity, setDestCity] = useState('Casablanca');
  const [destAddress, setDestAddress] = useState('Gauthier, Bd Zerktouni');
  const [destCoords, setDestCoords] = useState({ lat: 33.5852, lng: -7.6322 });

  const [selectedVehicle, setSelectedVehicle] = useState('moto');
  const [distanceKm, setDistanceKm] = useState(3.2);

  const [itemType, setItemType] = useState('');
  const [weight, setWeight] = useState('2 kg');

  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isExpress, setIsExpress] = useState(false);

  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('+212 6 ');

  const handleSelectDemandType = (nextType) => {
    setDemandType(nextType);
    if (nextType === 'document') {
      setSelectedVehicle('eco');
      setWeight('< 1 kg');
      setItemType('Dossier confidentiel & Documents');
    } else if (nextType === 'commande_commercant') {
      setSelectedVehicle('moto');
      setOrderRef(nextOrderRef());
    } else if (nextType === 'retour') {
      setItemType('Retour de marchandise / Échange');
    }
  };

  const priceBreakdown = useMemo(
    () =>
      calculateV3DeliveryPrice({
        vehicleId: selectedVehicle,
        distanceKm,
        isExpress,
        selectedOptions,
        isProSubscriber: currentUser?.role === 'merchant',
      }),
    [selectedVehicle, distanceKm, isExpress, selectedOptions, currentUser]
  );

  const handleRouteConfirmed = ({ origin: o, dest: d, distanceKm: dist }) => {
    setOriginCity(o.city);
    setOriginAddress(o.address);
    setOriginCoords(o.coords);

    setDestCity(d.city);
    setDestAddress(d.address);
    setDestCoords(d.coords);

    setDistanceKm(dist || 3.5);
  };

  const toggleOption = (optId) => {
    setSelectedOptions((prev) =>
      prev.includes(optId) ? prev.filter((id) => id !== optId) : [...prev, optId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!originCity || !originAddress || !destCity || !destAddress || !itemType) {
      showToast('Attention', 'Veuillez renseigner toutes les adresses et le contenu de la livraison.', 'warning');
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const trackingCode = `OLIV-${randomNum}-MA`;
    const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();

    const senderName = currentUser?.name || `Expéditeur (${originCity})`;
    const senderPhone = currentUser?.phone || '+212 6 61 00 11 22';
    const senderAvatar = currentUser?.avatar || getDefaultAvatar(currentUser?.role);

    const newDelivery = {
      id: `col_${Date.now()}`,
      trackingNumber: trackingCode,
      clientId: currentUser?.id || null,
      clientName: senderName,
      clientPhone: senderPhone,
      clientAvatar: senderAvatar,
      demandType,
      orderRef: demandType === 'commande_commercant' ? orderRef : null,
      isReady,
      originCity,
      originAddress,
      originCoords,
      destCity,
      destAddress,
      destCoords,
      distanceKm: priceBreakdown.distanceKm,
      vehicleType: selectedVehicle,
      vehicleLabel: VEHICLE_CONFIGS[selectedVehicle]?.label || 'MOTO',
      vehicleIcon: VEHICLE_CONFIGS[selectedVehicle]?.icon || 'fa-motorcycle',
      weight: weight || '2 kg',
      itemType,
      packageTitle: itemType,
      fragile: false,
      isExpress,
      selectedOptions,
      deliveryPrice: priceBreakdown.deliveryPrice,
      serviceFee: priceBreakdown.serviceFee,
      optionsTotal: priceBreakdown.optionsTotal,
      budgetSuggested: priceBreakdown.totalClient,
      assignedPrice: priceBreakdown.totalClient,
      driverGain: priceBreakdown.driverGain,
      olivCommission: priceBreakdown.olivCommission,
      tariffVersion: '2026-10-v3.0',
      recipientName: recipientName || 'Destinataire',
      recipientPhone: recipientPhone || '+212 6 00 00 00 00',
      status: 'pending_offers',
      assignedDriverId: null,
      currentGPS: null,
      otpCode: randomOtp,
      createdAt: "À l'instant",
      offers: [],
    };

    addDelivery(newDelivery);
    closeAllModals();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeAllModals()}>
        <div className="modal-container" style={{ maxWidth: '780px' }}>
          <div className="modal-header">
            <div className="modal-title-wrap">
              <div className="modal-icon-badge" style={{ background: '#0c0c0e', color: '#10b981' }}>
                <PackageCheck size={18} />
              </div>
              <div>
                <h3 className="modal-title">Demande de Livraison O&apos;liv</h3>
                <p className="modal-subtitle">Logistique à la demande • Tarification kilométrique transparente (v3.0)</p>
              </div>
            </div>
            <button type="button" className="modal-close-btn" onClick={closeAllModals}>
              <X size={16} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body" style={{ maxHeight: '78vh', overflowY: 'auto', padding: '1.5rem' }}>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label" style={{ fontWeight: 800, fontSize: '0.85rem' }}>
                  1. Type de demande <span className="req">*</span>
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '8px' }}>
                  {Object.values(DEMAND_TYPES).map((dt) => (
                    <button
                      key={dt.id}
                      type="button"
                      onClick={() => handleSelectDemandType(dt.id)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-md)',
                        border: demandType === dt.id ? '2px solid #0c0c0e' : '1px solid var(--oliv-gray-200)',
                        background: demandType === dt.id ? '#0c0c0e' : '#ffffff',
                        color: demandType === dt.id ? '#ffffff' : '#18181b',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '0.82rem' }}>
                        <AppIcon name={dt.icon} size={14} color={demandType === dt.id ? '#10b981' : '#71717a'} />
                        <span>{dt.label}</span>
                      </div>
                      <div style={{ fontSize: '0.7rem', marginTop: '3px', opacity: 0.8 }}>
                        {dt.description.slice(0, 42)}...
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {demandType === 'commande_commercant' && (
                <div style={{ background: '#faf5ff', border: '1px solid #e9d5ff', borderRadius: 'var(--radius-md)', padding: '12px', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <label className="form-label" style={{ fontSize: '0.78rem', color: '#6b21a8' }}>
                        Numéro de bon / Réf Commande
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Ex: CMD-8492"
                        value={orderRef}
                        onChange={(e) => setOrderRef(e.target.value)}
                        style={{ background: 'white' }}
                      />
                    </div>
                    <div>
                      <label className="form-label" style={{ fontSize: '0.78rem', color: '#6b21a8' }}>
                        Statut en cuisine / magasin
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsReady(!isReady)}
                        style={{
                          padding: '8px 16px',
                          borderRadius: 'var(--radius-md)',
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          border: 'none',
                          cursor: 'pointer',
                          background: isReady ? '#10b981' : '#f59e0b',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        {isReady ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                        {isReady ? 'Commande Prête au ramassage' : 'En cours de préparation'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label className="form-label" style={{ margin: 0, fontWeight: 800, fontSize: '0.85rem' }}>
                    2. Itinéraire &amp; Adresses (Collecte ➔ Livraison)
                  </label>
                  <button
                    type="button"
                    onClick={() => openRoutePickerModal('origin')}
                    style={{
                      background: '#ecfdf5',
                      color: '#047857',
                      border: '1px solid #a7f3d0',
                      borderRadius: '9999px',
                      padding: '4px 12px',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <MapPin size={13} /> Pointer sur la carte GPS ({distanceKm.toFixed(1)} km)
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Ville de Collecte</label>
                    <select className="form-select" value={originCity} onChange={(e) => setOriginCity(e.target.value)}>
                      {MOROCCAN_CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Adresse de Collecte (Ramassage)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={originAddress}
                      onChange={(e) => setOriginAddress(e.target.value)}
                      placeholder="Rue, Immeuble, Étage, Quartier"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Ville de Livraison</label>
                    <select className="form-select" value={destCity} onChange={(e) => setDestCity(e.target.value)}>
                      {MOROCCAN_CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Adresse de Livraison (Destinataire)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={destAddress}
                      onChange={(e) => setDestAddress(e.target.value)}
                      placeholder="Rue, Quartier, Résidence, Appartement"
                      required
                    />
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label" style={{ fontWeight: 800, fontSize: '0.85rem' }}>
                  3. Choix du Véhicule (Barème kilométrique officiel)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px' }}>
                  {['eco', 'moto', 'auto', 'pro'].map((vKey) => {
                    const v = VEHICLE_CONFIGS[vKey];
                    if (!v) return null;
                    const isSelected = selectedVehicle === vKey;
                    return (
                      <div
                        key={vKey}
                        onClick={() => setSelectedVehicle(vKey)}
                        style={{
                          border: isSelected ? '2px solid #0c0c0e' : '1px solid var(--oliv-gray-200)',
                          borderRadius: 'var(--radius-md)',
                          padding: '12px',
                          cursor: 'pointer',
                          background: isSelected ? '#f8fafc' : '#ffffff',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0c0c0e', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <AppIcon name={v.icon} size={14} color={isSelected ? '#10b981' : '#71717a'} />
                            {v.label}
                          </span>
                          <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#059669' }}>{v.minPrice} DH</span>
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--oliv-gray-500)', lineHeight: '1.3' }}>{v.description}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 2 }}>
                  <label className="form-label">Nature du contenu / Colis <span className="req">*</span></label>
                  <input
                    type="text"
                    className="form-input"
                    value={itemType}
                    onChange={(e) => setItemType(e.target.value)}
                    placeholder="Ex: Vêtements e-commerce, Ordinateur, Clés, Plats chauds"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Poids approximatif</label>
                  <input
                    type="text"
                    className="form-input"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="Ex: 2.5 kg"
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label" style={{ fontWeight: 800, fontSize: '0.85rem' }}>
                  4. Options &amp; Services additionnels
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                  {Object.values(PAID_OPTIONS).map((opt) => {
                    const isChecked = selectedOptions.includes(opt.id) || (opt.id === 'express' && isExpress);
                    return (
                      <label
                        key={opt.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-md)',
                          border: isChecked ? '1px solid #10b981' : '1px solid var(--oliv-gray-200)',
                          background: isChecked ? '#ecfdf5' : '#ffffff',
                          cursor: 'pointer',
                          fontSize: '0.78rem',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            if (opt.id === 'express') setIsExpress(!isExpress);
                            toggleOption(opt.id);
                          }}
                          style={{ accentColor: '#0c0c0e' }}
                        />
                        <div style={{ flex: 1 }}>
                          <span style={{ fontWeight: 700, color: '#0c0c0e' }}>{opt.label}</span>
                          <span style={{ fontWeight: 800, color: '#059669', marginLeft: '6px' }}>+{opt.price} DH</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Nom du Destinataire <span className="req">*</span></label>
                  <input
                    type="text"
                    className="form-input"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Nom complet ou boutique"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Téléphone Destinataire (Pour code OTP) <span className="req">*</span></label>
                  <input
                    type="tel"
                    className="form-input"
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    placeholder="+212 6 XX XX XX XX"
                    required
                  />
                </div>
              </div>

              <div style={{ background: '#0c0c0e', color: 'white', borderRadius: 'var(--radius-lg)', padding: '16px', marginTop: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '10px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Receipt size={15} color="#10b981" />
                    Détail du prix garanti (Zéro frais caché)
                  </span>
                  <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px', color: '#10b981' }}>
                    Distance : {priceBreakdown.distanceKm} km
                  </span>
                </div>

                <div style={{ fontSize: '0.8rem', lineHeight: '1.8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#a1a1aa' }}>Course de base ({VEHICLE_CONFIGS[selectedVehicle]?.label}) :</span>
                    <strong>{priceBreakdown.deliveryPrice} DH</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#a1a1aa' }}>Frais de service plateforme O&apos;liv (Traçabilité &amp; Matching) :</span>
                    <strong>{priceBreakdown.serviceFee} DH</strong>
                  </div>
                  {priceBreakdown.optionsTotal > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6ee7b7' }}>
                      <span>Suppléments &amp; Options choisies :</span>
                      <strong>+{priceBreakdown.optionsTotal} DH</strong>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '8px', marginTop: '6px', fontSize: '1rem', fontWeight: 900 }}>
                    <span style={{ color: '#ffffff' }}>Total à régler (Cash à la livraison) :</span>
                    <span style={{ color: '#10b981', fontSize: '1.15rem' }}>{priceBreakdown.totalClient} DH</span>
                  </div>
                </div>

                <div style={{ fontSize: '0.72rem', color: '#71717a', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Shield size={13} color="#10b981" />
                  <span>Dont <strong>{priceBreakdown.driverGain} DH</strong> directement reversés au livreur indépendant (~70%).</span>
                </div>
              </div>
            </div>

            <div className="modal-footer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'white', borderTop: '1px solid var(--oliv-gray-200)', padding: '1rem 1.5rem' }}>
              <button type="button" className="btn btn-outline" onClick={closeAllModals}>
                Annuler
              </button>
              <button
                type="submit"
                className="btn btn-black btn-lg"
                style={{
                  background: '#0c0c0e',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  padding: '0.85rem 2rem',
                  borderRadius: '9999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
                  cursor: 'pointer',
                }}
              >
                <Check size={16} />
                <span>Commander • {priceBreakdown.totalClient} DH</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <RoutePickerModal onRouteConfirmed={handleRouteConfirmed} />
    </>
  );
};

export default CreateDeliveryModal;
