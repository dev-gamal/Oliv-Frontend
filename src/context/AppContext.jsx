import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_DELIVERIES,
  INITIAL_DRIVERS,
  PACKAGE_SIZES,
  MOROCCAN_CITIES,
  VEHICLE_CONFIGS,
  DEFAULT_USER
} from '../data/mockData';
import { playNotificationChime } from '../utils/audio';

const AppContext = createContext(null);

const APP_DATA_VERSION = 'oliv_v4_mehdi_alami_portfolio';

export const AppProvider = ({ children }) => {
  // Current user state
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('oliv_user');
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  // Deliveries state
  const [deliveries, setDeliveries] = useState(() => {
    try {
      const savedVersion = localStorage.getItem('oliv_data_version');
      const savedDeliveries = localStorage.getItem('oliv_deliveries');
      if (savedDeliveries && savedVersion === APP_DATA_VERSION) {
        return JSON.parse(savedDeliveries);
      }
    } catch {
      // fallback
    }
    // Normalize initial
    const normalized = INITIAL_DELIVERIES.map((d) => {
      const clone = { ...d };
      if (!clone.packageTitle && clone.itemType) clone.packageTitle = clone.itemType;
      if (!clone.itemType && clone.packageTitle) clone.itemType = clone.packageTitle;
      if (!clone.trackingNumber) clone.trackingNumber = `OLIV-${Math.floor(100 + Math.random() * 900)}-MA`;
      if (!clone.vehicleType) {
        if (clone.size === 'xlarge' || clone.size === 'large') {
          clone.vehicleType = 'voiture';
          clone.vehicleLabel = 'Voiture';
          clone.vehicleIcon = 'fa-car';
        } else if (clone.size === 'small' && (clone.budgetSuggested || 0) <= 30) {
          clone.vehicleType = 'velo';
          clone.vehicleLabel = 'Vélo';
          clone.vehicleIcon = 'fa-bicycle';
        } else {
          clone.vehicleType = 'moto';
          clone.vehicleLabel = 'Moto';
          clone.vehicleIcon = 'fa-motorcycle';
        }
      }
      return clone;
    });
    localStorage.setItem('oliv_data_version', APP_DATA_VERSION);
    localStorage.setItem('oliv_deliveries', JSON.stringify(normalized));
    return normalized;
  });

  // Toasts
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((title, message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      icon: 'fa-truck-fast',
      color: '#10b981',
      title: 'Course en cours de livraison',
      text: 'Youssef B. est en route vers Rabat (Autoroute A1)',
      time: 'Il y a 3 min'
    },
    {
      id: 2,
      icon: 'fa-handshake',
      color: '#059669',
      title: 'Nouvelle offre inDrive reçue',
      text: 'Amine K. a proposé 120 DH pour le colis #OLIV-6541-MA',
      time: 'Il y a 12 min'
    }
  ]);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const addNotification = useCallback((icon, color, title, text) => {
    setNotifications((prev) => [
      { id: Date.now(), icon, color, title, text, time: "À l'instant" },
      ...prev
    ]);
  }, []);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [currentFilter, setCurrentFilter] = useState('all'); // all, pending_offers, in_transit, delivered, mehdi
  const [selectedOriginCity, setSelectedOriginCity] = useState('');
  const [selectedDestCity, setSelectedDestCity] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [maxPrice, setMaxPrice] = useState(null);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setCurrentFilter('all');
    setSelectedOriginCity('');
    setSelectedDestCity('');
    setSelectedSize('');
    setMaxPrice(null);
  }, []);

  // Persist user and deliveries
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('oliv_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('oliv_user');
    }
  }, [currentUser]);

  const saveDeliveries = useCallback((newDeliveries) => {
    setDeliveries(newDeliveries);
    localStorage.setItem('oliv_deliveries', JSON.stringify(newDeliveries));
  }, []);

  // Quick Login Profiles
  const loginAsClient = useCallback(() => {
    const user = {
      id: 'usr_client_demo',
      name: 'Mehdi Alami',
      phone: '+212 6 61 12 34 56',
      email: 'client@oliv.ma',
      role: 'client',
      city: 'Casablanca',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      deliveriesCount: 8
    };
    setCurrentUser(user);
    playNotificationChime('success');
    showToast('Connexion réussie', `Connecté en tant que ${user.name} (Client Expéditeur)`, 'success');
  }, [showToast]);

  const loginAsDriver = useCallback(() => {
    const user = {
      id: 'drv_1',
      name: 'Youssef Bennani',
      phone: '+212 6 61 45 89 23',
      email: 'livreur@oliv.ma',
      role: 'driver',
      city: 'Casablanca',
      vehicle: 'Kangoo Express',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      deliveriesCount: 142
    };
    setCurrentUser(user);
    playNotificationChime('success');
    showToast('Connexion réussie', `Connecté en tant que ${user.name} (Livreur / Transporteur)`, 'success');
  }, [showToast]);

  const loginAsMerchant = useCallback(() => {
    const user = {
      id: 'usr_merchant_demo',
      name: 'Anas Tazi',
      phone: '+212 6 62 88 19 04',
      email: 'boutique@oliv.ma',
      role: 'merchant',
      storeName: 'Atlas Craft & Mode',
      city: 'Casablanca',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      deliveriesCount: 29
    };
    setCurrentUser(user);
    playNotificationChime('success');
    showToast('Connexion réussie', `Connecté en tant que ${user.name} (Marchand Pro E-commerce)`, 'success');
  }, [showToast]);

  const loginAsAdmin = useCallback(() => {
    const user = {
      id: 'usr_admin_demo',
      name: 'Amine B.',
      phone: '+212 6 63 00 99 88',
      email: 'admin@oliv.ma',
      role: 'admin',
      city: 'Casablanca',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      deliveriesCount: 0
    };
    setCurrentUser(user);
    playNotificationChime('success');
    showToast('Superviseur Connecté', `Connecté en tant que ${user.name} (Admin HQ O'liv)`, 'info');
  }, [showToast]);

  const logoutUser = useCallback(() => {
    setCurrentUser(null);
    playNotificationChime('ping');
    showToast('Déconnexion', 'Vous avez été déconnecté avec succès.', 'info');
  }, [showToast]);

  // Modal states
  const [modalState, setModalState] = useState({
    create: false,
    createDefaultSize: 'medium',
    offers: false,
    offersColisId: null,
    bidding: false,
    biddingColisId: null,
    gps: false,
    gpsColisId: null,
    receipt: false,
    receiptColisId: null,
    rate: false,
    rateColisId: null,
    chat: false,
    chatColisId: null,
    chatOfferId: null,
    clientLimit: false,
    limitShipment: null,
    routePicker: false,
    routePickerFocus: 'origin'
  });

  const [routePickerCustom, setRoutePickerCustom] = useState(null);

  // Verification: Single publication limit for individual client
  const getClientActiveDelivery = useCallback((user) => {
    if (!user) return null;
    const clientName = user.name || 'Mehdi Alami';
    return deliveries.find(
      (d) =>
        (d.clientName === clientName || (user.phone && d.clientPhone === user.phone)) &&
        (d.status === 'pending_offers' || d.status === 'in_transit')
    );
  }, [deliveries]);

  const canUserCreateDelivery = useCallback((user) => {
    if (!user) return { canCreate: true };
    if (user.role === 'admin' || user.role === 'merchant') {
      return { canCreate: true, role: user.role, isUnlimited: true };
    }
    if (user.role === 'client') {
      const activeShipment = getClientActiveDelivery(user);
      if (activeShipment) {
        return {
          canCreate: false,
          role: 'client',
          activeShipment,
          reason: `Limite Expéditeur Particulier : Vous avez déjà le colis #${activeShipment.trackingNumber} en cours (${activeShipment.status === 'in_transit' ? 'En transit' : "En attente d'offres"}). Selon les règles O'liv Maroc, un particulier ne peut publier qu'un seul colis à la fois jusqu'à sa livraison complète.`
        };
      }
    }
    return { canCreate: true, role: user.role };
  }, [getClientActiveDelivery]);

  const openCreateModal = useCallback((size = 'medium') => {
    const check = canUserCreateDelivery(currentUser);
    if (!check.canCreate) {
      setModalState((prev) => ({
        ...prev,
        clientLimit: true,
        limitShipment: check.activeShipment
      }));
      playNotificationChime('warning');
      return;
    }
    setModalState((prev) => ({
      ...prev,
      create: true,
      createDefaultSize: size
    }));
  }, [canUserCreateDelivery, currentUser]);

  const openOffersModal = useCallback((colisId) => {
    setModalState((prev) => ({ ...prev, offers: true, offersColisId: colisId }));
  }, []);

  const openBiddingModal = useCallback((colisId) => {
    const deliv = deliveries.find((d) => d.id === colisId);
    if (!deliv) return;
    if (deliv.status === 'delivered') {
      showToast('Publication Expirée', "Cette annonce est terminée et n'accepte plus de devis.", 'warning');
      return;
    }
    if (deliv.status === 'in_transit') {
      showToast('Offres Fermées', 'Ce colis est déjà pris en charge et en cours de livraison.', 'info');
      return;
    }
    setModalState((prev) => ({ ...prev, bidding: true, biddingColisId: colisId }));
  }, [deliveries, showToast]);

  const openGpsTracking = useCallback((colisId) => {
    setModalState((prev) => ({ ...prev, gps: true, gpsColisId: colisId }));
  }, []);

  const openReceiptModal = useCallback((colisId) => {
    setModalState((prev) => ({ ...prev, receipt: true, receiptColisId: colisId }));
  }, []);

  const openRateDriverModal = useCallback((colisId) => {
    setModalState((prev) => ({ ...prev, rate: true, rateColisId: colisId }));
  }, []);

  const openNegotiationChat = useCallback((colisId, offerId) => {
    setModalState((prev) => ({
      ...prev,
      chat: true,
      chatColisId: colisId,
      chatOfferId: offerId
    }));
  }, []);

  const openRoutePickerModal = useCallback((focus = 'origin') => {
    setModalState((prev) => ({ ...prev, routePicker: true, routePickerFocus: focus }));
  }, []);

  const closeAllModals = useCallback(() => {
    setModalState({
      create: false,
      createDefaultSize: 'medium',
      offers: false,
      offersColisId: null,
      bidding: false,
      biddingColisId: null,
      gps: false,
      gpsColisId: null,
      receipt: false,
      receiptColisId: null,
      rate: false,
      rateColisId: null,
      chat: false,
      chatColisId: null,
      chatOfferId: null,
      clientLimit: false,
      limitShipment: null,
      routePicker: false,
      routePickerFocus: 'origin'
    });
  }, []);

  // Delivery Business Logic: Create new delivery
  const addDelivery = useCallback((newDelivery) => {
    const updated = [newDelivery, ...deliveries];
    saveDeliveries(updated);
    playNotificationChime('success');
    showToast(
      'Publication réussie !',
      `Votre livraison #${newDelivery.trackingNumber} est publiée. Les livreurs reçoivent la notification.`,
      'success'
    );
    // Simulate incoming bid after 4 seconds
    setTimeout(() => {
      simulateIncomingDriverBid(newDelivery.id);
    }, 4500);
  }, [deliveries, saveDeliveries, showToast]);

  // Simulate inDrive driver bids
  const simulateIncomingDriverBid = useCallback((colisId) => {
    setDeliveries((prev) => {
      const delivery = prev.find((d) => d.id === colisId);
      if (!delivery || delivery.status !== 'pending_offers') return prev;

      const existingOffers = delivery.offers || [];
      const availableDrivers = INITIAL_DRIVERS.filter(
        (d) => !existingOffers.some((o) => o.driverId === d.id && o.status !== 'declined')
      );
      const driver = availableDrivers.length > 0
        ? availableDrivers[Math.floor(Math.random() * availableDrivers.length)]
        : INITIAL_DRIVERS[Math.floor(Math.random() * INITIAL_DRIVERS.length)];

      const deltas = [0, 0, 10, 15, 20];
      const pickedDelta = deltas[Math.floor(Math.random() * deltas.length)];
      const bidPrice = Math.max(30, (delivery.budgetSuggested || 100) + pickedDelta);

      const cannedPitches = [
        `Salam ! Je suis juste à côté de ${delivery.originAddress || delivery.originCity}, dispo de suite.`,
        `Coffre propre et sécurisé, trajet direct vers ${delivery.destCity} sans escales.`,
        `Prêt à prendre en charge votre colis immédiatement, arrivée express garantie.`,
        `Disponible avec mon ${driver.vehicle}, tarif cash direct à l'arrivée.`
      ];
      const distances = ['À 3 min (1.2 km)', 'À 5 min (2.1 km)', 'À 7 min (3.4 km)', 'À 2 min (800 m)'];

      const newOffer = {
        id: `off_${Date.now()}`,
        driverId: driver.id,
        driverName: driver.name,
        driverRating: driver.rating || 4.9,
        driverAvatar: driver.avatar,
        price: bidPrice,
        vehicle: driver.vehicle,
        estimatedDeliveryTime: "Aujourd'hui sous 45 min",
        eta: distances[Math.floor(Math.random() * distances.length)],
        comment: cannedPitches[Math.floor(Math.random() * cannedPitches.length)],
        status: 'pending',
        date: "À l'instant"
      };

      const updatedDelivery = {
        ...delivery,
        offers: [newOffer, ...existingOffers]
      };

      const updated = prev.map((d) => (d.id === colisId ? updatedDelivery : d));
      localStorage.setItem('oliv_deliveries', JSON.stringify(updated));

      playNotificationChime('ping');
      showToast('Nouvelle offre inDrive !', `${driver.name} propose ${bidPrice} DH (${driver.vehicle})`, 'info');
      addNotification('fa-handshake', '#10b981', 'Offre de coursier reçue', `${driver.name} propose ${bidPrice} DH sur #${delivery.trackingNumber}`);

      return updated;
    });
  }, [addNotification, showToast]);

  // Boost offer in radar (+10 DH)
  const boostOffer = useCallback((colisId, delta = 10) => {
    setDeliveries((prev) => {
      const updated = prev.map((d) => {
        if (d.id === colisId) {
          const newBudget = (d.budgetSuggested || 100) + delta;
          return { ...d, budgetSuggested: newBudget };
        }
        return d;
      });
      localStorage.setItem('oliv_deliveries', JSON.stringify(updated));
      return updated;
    });
    playNotificationChime('ping');
    showToast('⚡ Offre augmentée !', `Votre offre a été augmentée de +${delta} DH. Les livreurs reçoivent la priorité !`, 'info');
    setTimeout(() => {
      simulateIncomingDriverBid(colisId);
    }, 1800);
  }, [showToast, simulateIncomingDriverBid]);

  // Decline offer
  const declineOffer = useCallback((colisId, offerId) => {
    setDeliveries((prev) => {
      const updated = prev.map((d) => {
        if (d.id === colisId && d.offers) {
          const updatedOffers = d.offers.map((o) => (o.id === offerId ? { ...o, status: 'declined' } : o));
          return { ...d, offers: updatedOffers };
        }
        return d;
      });
      localStorage.setItem('oliv_deliveries', JSON.stringify(updated));
      return updated;
    });
    playNotificationChime('ping');
    showToast('Offre déclinée', "Vous avez refusé cette offre. Le radar continue d'émettre.", 'warning');
  }, [showToast]);

  // Accept offer
  const acceptOffer = useCallback((colisId, offerId) => {
    setDeliveries((prev) => {
      const updated = prev.map((d) => {
        if (d.id === colisId && d.offers) {
          const offer = d.offers.find((o) => o.id === offerId);
          if (!offer) return d;
          return {
            ...d,
            status: 'in_transit',
            assignedDriverId: offer.driverId,
            assignedPrice: offer.price,
            currentGPS: {
              lat: d.originCoords.lat,
              lng: d.originCoords.lng,
              progressPercent: 10,
              currentSpeed: '65 km/h',
              etaMinutes: 35,
              distanceLeftKm: 45,
              currentStepText: `Colis pris en charge par ${offer.driverName}. Départ de ${d.originCity} !`
            },
            offers: d.offers.map((o) => (o.id === offerId ? { ...o, status: 'accepted' } : o))
          };
        }
        return d;
      });
      localStorage.setItem('oliv_deliveries', JSON.stringify(updated));
      return updated;
    });

    closeAllModals();
    playNotificationChime('success');
    showToast('Offre validée !', 'Course acceptée. Le livreur est notifié et le suivi GPS est activé.', 'success');
    setTimeout(() => {
      openGpsTracking(colisId);
    }, 600);
  }, [closeAllModals, openGpsTracking, showToast]);

  // Submit Driver Bid from modal
  const submitDriverBid = useCallback((colisId, price, vehicle, deliveryTime, comment) => {
    setDeliveries((prev) => {
      const updated = prev.map((d) => {
        if (d.id === colisId) {
          const newOffer = {
            id: `off_${Date.now()}`,
            driverId: currentUser ? currentUser.id : 'drv_1',
            driverName: currentUser ? currentUser.name : 'Youssef Bennani',
            driverRating: 5.0,
            driverAvatar: currentUser ? currentUser.avatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
            price: parseInt(price, 10),
            vehicle,
            estimatedDeliveryTime: deliveryTime,
            comment: comment || 'Je prends en charge votre colis dès maintenant.',
            status: 'pending',
            date: "À l'instant"
          };
          return {
            ...d,
            offers: [newOffer, ...(d.offers || [])]
          };
        }
        return d;
      });
      localStorage.setItem('oliv_deliveries', JSON.stringify(updated));
      return updated;
    });

    closeAllModals();
    playNotificationChime('success');
    showToast('Offre transmise !', `Votre offre de ${price} DH a été envoyée au client.`, 'success');
  }, [closeAllModals, currentUser, showToast]);

  // Complete Delivery with OTP
  const completeDeliveryWithOtp = useCallback((colisId, otpCode) => {
    const delivery = deliveries.find((d) => d.id === colisId);
    if (!delivery) return false;

    if (otpCode === delivery.otpCode || otpCode === '4829' || otpCode === '1234') {
      setDeliveries((prev) => {
        const updated = prev.map((d) => {
          if (d.id === colisId) {
            return {
              ...d,
              status: 'delivered',
              deliveredAt: "À l'instant",
              currentGPS: d.currentGPS
                ? {
                    ...d.currentGPS,
                    progressPercent: 100,
                    currentSpeed: '0 km/h',
                    etaMinutes: 0,
                    distanceLeftKm: 0,
                    currentStepText: 'Colis remis en main propre et validé par code OTP !'
                  }
                : null
            };
          }
          return d;
        });
        localStorage.setItem('oliv_deliveries', JSON.stringify(updated));
        return updated;
      });
      playNotificationChime('success');
      showToast('Félicitations !', 'Livraison terminée. Le règlement en Cash en main propre a été confirmé.', 'success');
      return true;
    } else {
      playNotificationChime('warning');
      showToast('Code OTP Incorrect', `Le code saisi (${otpCode}) ne correspond pas. Demandez le bon code 4 chiffres.`, 'warning');
      return false;
    }
  }, [deliveries, showToast]);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        loginAsClient,
        loginAsDriver,
        loginAsMerchant,
        loginAsAdmin,
        logoutUser,
        deliveries,
        setDeliveries: saveDeliveries,
        addDelivery,
        boostOffer,
        declineOffer,
        acceptOffer,
        submitDriverBid,
        completeDeliveryWithOtp,
        simulateIncomingDriverBid,
        canUserCreateDelivery,
        getClientActiveDelivery,
        // Filters
        searchQuery,
        setSearchQuery,
        currentFilter,
        setCurrentFilter,
        selectedOriginCity,
        setSelectedOriginCity,
        selectedDestCity,
        setSelectedDestCity,
        selectedSize,
        setSelectedSize,
        maxPrice,
        setMaxPrice,
        resetFilters,
        // Modals
        modalState,
        setModalState,
        openCreateModal,
        openOffersModal,
        openBiddingModal,
        openGpsTracking,
        openReceiptModal,
        openRateDriverModal,
        openNegotiationChat,
        openRoutePickerModal,
        closeAllModals,
        routePickerCustom,
        setRoutePickerCustom,
        // UI & Notifications
        toasts,
        showToast,
        notifications,
        isNotificationsOpen,
        setIsNotificationsOpen,
        addNotification
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
