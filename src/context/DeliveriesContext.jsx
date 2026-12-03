import { useCallback, useEffect, useMemo, useState } from 'react';
import { INITIAL_DELIVERIES, INITIAL_DRIVERS } from '../data/mockData';
import { STORAGE_KEYS, USE_MOCKS, getDefaultAvatar, mapBackendRoleToUi } from '../constants';
import commandeService from '../services/commandeService';
import { useAuth } from '../hooks/useAuth';
import { useModals, useNotifications, useToastActions } from '../hooks/useUI';
import { playNotificationChime } from '../utils/audio';
import { DeliveriesContext } from './deliveriesContextDef';

const APP_DATA_VERSION = 'oliv_v4_mehdi_alami_portfolio';

function normalizeInitialMockDeliveries() {
  try {
    const savedVersion = localStorage.getItem(STORAGE_KEYS.DATA_VERSION);
    const savedDeliveries = localStorage.getItem(STORAGE_KEYS.DELIVERIES);
    if (savedDeliveries && savedVersion === APP_DATA_VERSION) {
      return JSON.parse(savedDeliveries);
    }
  } catch {
    // fallback to fresh seed
  }

  const normalized = INITIAL_DELIVERIES.map((d, idx) => {
    const clone = { ...d };
    if (!clone.packageTitle && clone.itemType) clone.packageTitle = clone.itemType;
    if (!clone.itemType && clone.packageTitle) clone.itemType = clone.packageTitle;
    if (!clone.trackingNumber) clone.trackingNumber = `OLIV-${100 + idx}-MA`;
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

  localStorage.setItem(STORAGE_KEYS.DATA_VERSION, APP_DATA_VERSION);
  localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(normalized));
  return normalized;
}

function mapBackendStatutToUi(statut) {
  switch (statut) {
    case 'LIVREE':
    case 'CLOTUREE':
      return 'delivered';
    case 'ACCEPTEE':
    case 'EN_ROUTE_COLLECTE':
    case 'COLLECTEE':
    case 'EN_LIVRAISON':
      return 'in_transit';
    default:
      return 'pending_offers';
  }
}

function mapVehiculeToUi(vehicule) {
  switch (vehicule) {
    case 'ECO':
      return { vehicleType: 'eco', vehicleLabel: 'ECO (Vélo)', vehicleIcon: 'fa-bicycle' };
    case 'AUTO':
      return { vehicleType: 'auto', vehicleLabel: 'AUTO (Volume)', vehicleIcon: 'fa-car' };
    case 'PRO':
      return { vehicleType: 'pro', vehicleLabel: 'PRO (Utilitaire)', vehicleIcon: 'fa-truck-front' };
    case 'MOTO':
    default:
      return { vehicleType: 'moto', vehicleLabel: 'MOTO (Express)', vehicleIcon: 'fa-motorcycle' };
  }
}

function mapBackendCommandeToUi(c, user) {
  const veh = mapVehiculeToUi(c.vehiculeRequis);
  const total = Number(c.detailFinancier?.totalPayeExpediteurDh ?? 35);
  const serviceFee = Number(c.detailFinancier?.fraisServiceDh ?? 3);
  return {
    id: c.id,
    trackingNumber: c.referenceUnique,
    tokenSuiviDestinataire: c.tokenSuiviDestinataire,
    clientId: user?.id || null,
    clientName: user?.name || 'Expéditeur',
    clientAvatar: user?.avatar || getDefaultAvatar(user?.role),
    originCity: c.zone || 'Maroc',
    originAddress: c.adresseCollecte || '',
    destCity: c.zone || 'Maroc',
    destAddress: c.adresseLivraison || '',
    recipientName: c.destinataireNom || '',
    recipientPhone: c.destinataireTelephone || '',
    itemType: c.referenceInterneCommercant || c.typeDemande || 'Colis',
    packageTitle: c.referenceInterneCommercant || c.typeDemande || 'Colis',
    demandType: (c.typeDemande || 'COLIS').toLowerCase(),
    ...veh,
    distanceKm: Number(c.distanceFactureeKm ?? 0),
    budgetSuggested: total,
    assignedPrice: total,
    deliveryPrice: Math.max(0, total - serviceFee),
    serviceFee,
    status: mapBackendStatutToUi(c.statut),
    backendStatut: c.statut,
    offers: [],
    checkpoints: (c.historiqueStatuts || []).map((h) => ({
      title: h.nouveauStatut,
      time: h.dateTransition,
      done: true,
      desc: h.commentaire || '',
    })),
    createdAt: c.dateCreation || '',
  };
}

export const DeliveriesProvider = ({ children }) => {
  const { user, isAuthenticated, isExpediteur } = useAuth();
  const { showToast } = useToastActions();
  const { addNotification } = useNotifications();
  const {
    openCreateModalRaw,
    openClientLimitModal,
    openBiddingModalRaw,
    openGpsTracking,
    closeAllModals,
  } = useModals();

  const [deliveriesState, setDeliveriesState] = useState(() =>
    USE_MOCKS ? normalizeInitialMockDeliveries() : []
  );

  // En mode réel (VITE_USE_MOCKS !== 'true'), charger depuis l'API backend authentifiée
  const refreshDeliveries = useCallback(async () => {
    if (USE_MOCKS || !isAuthenticated || !isExpediteur) {
      return;
    }
    try {
      const list = await commandeService.listerMesCommandes();
      setDeliveriesState(
        Array.isArray(list) ? list.map((c) => mapBackendCommandeToUi(c, user)) : []
      );
    } catch {
      // Erreur gérée silencieusement au chargement initial ou remontée sur action explicite
    }
  }, [isAuthenticated, isExpediteur, user]);

  useEffect(() => {
    if (USE_MOCKS || !isAuthenticated || !isExpediteur) {
      return undefined;
    }
    let cancelled = false;
    commandeService
      .listerMesCommandes()
      .then((list) => {
        if (!cancelled) {
          setDeliveriesState(
            Array.isArray(list) ? list.map((c) => mapBackendCommandeToUi(c, user)) : []
          );
        }
      })
      .catch(() => {
        // Erreur gérée silencieusement au chargement initial
      });
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, isExpediteur, user]);

  const deliveries = useMemo(
    () => (!USE_MOCKS && (!isAuthenticated || !isExpediteur) ? [] : deliveriesState),
    [deliveriesState, isAuthenticated, isExpediteur]
  );

  const saveDeliveries = useCallback((nextDeliveries) => {
    setDeliveriesState(nextDeliveries);
    if (USE_MOCKS) {
      localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(nextDeliveries));
    }
  }, []);

  const getClientActiveDelivery = useCallback(
    (targetUser) => {
      if (!targetUser) return null;
      return deliveries.find((d) => {
        const matchesClient =
          (targetUser.id && d.clientId && d.clientId === targetUser.id) ||
          (targetUser.name && d.clientName === targetUser.name) ||
          (targetUser.phone && d.clientPhone === targetUser.phone);
        const isActive = d.status === 'pending_offers' || d.status === 'in_transit';
        return matchesClient && isActive;
      });
    },
    [deliveries]
  );

  const canUserCreateDelivery = useCallback(
    (targetUser) => {
      if (!targetUser) return { canCreate: true };
      const normalizedRole = mapBackendRoleToUi(targetUser.role);

      if (normalizedRole === 'admin' || normalizedRole === 'merchant') {
        return { canCreate: true, role: normalizedRole, isUnlimited: true };
      }

      if (normalizedRole === 'client') {
        const activeShipment = getClientActiveDelivery(targetUser);
        if (activeShipment) {
          return {
            canCreate: false,
            role: 'client',
            activeShipment,
            reason: `Limite Expéditeur Particulier : Vous avez déjà le colis #${activeShipment.trackingNumber} en cours.`,
          };
        }
      }

      return { canCreate: true, role: normalizedRole };
    },
    [getClientActiveDelivery]
  );

  const openCreateModal = useCallback(
    (size = 'medium') => {
      const check = canUserCreateDelivery(user);
      if (!check.canCreate) {
        openClientLimitModal(check.activeShipment);
        playNotificationChime('warning');
        return;
      }
      openCreateModalRaw(size);
    },
    [canUserCreateDelivery, user, openClientLimitModal, openCreateModalRaw]
  );

  const openBiddingModal = useCallback(
    (colisId) => {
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
      openBiddingModalRaw(colisId);
    },
    [deliveries, showToast, openBiddingModalRaw]
  );

  // Simulation d'offre livreur (strictement réservée au mode VITE_USE_MOCKS === 'true')
  const simulateIncomingDriverBid = useCallback(
    (colisId) => {
      if (!USE_MOCKS) return;

      setDeliveriesState((prev) => {
        const delivery = prev.find((d) => d.id === colisId);
        if (!delivery || delivery.status !== 'pending_offers') return prev;

        const existingOffers = delivery.offers || [];
        const availableDrivers = INITIAL_DRIVERS.filter(
          (d) => !existingOffers.some((o) => o.driverId === d.id && o.status !== 'declined')
        );
        const driver =
          availableDrivers.length > 0
            ? availableDrivers[Math.floor(Math.random() * availableDrivers.length)]
            : INITIAL_DRIVERS[Math.floor(Math.random() * INITIAL_DRIVERS.length)];

        const deltas = [0, 0, 10, 15, 20];
        const pickedDelta = deltas[Math.floor(Math.random() * deltas.length)];
        const bidPrice = Math.max(30, (delivery.budgetSuggested || 100) + pickedDelta);

        const cannedPitches = [
          `Salam ! Je suis juste à côté de ${delivery.originAddress || delivery.originCity}, dispo de suite.`,
          `Coffre propre et sécurisé, trajet direct vers ${delivery.destCity} sans escales.`,
          `Prêt à prendre en charge votre colis immédiatement, arrivée express garantie.`,
          `Disponible avec mon ${driver.vehicle}, tarif cash direct à l'arrivée.`,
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
          date: "À l'instant",
        };

        const updatedDelivery = {
          ...delivery,
          offers: [newOffer, ...existingOffers],
        };

        const updated = prev.map((d) => (d.id === colisId ? updatedDelivery : d));
        localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(updated));

        playNotificationChime('ping');
        showToast('Nouvelle offre inDrive !', `${driver.name} propose ${bidPrice} DH (${driver.vehicle})`, 'info');
        addNotification(
          'fa-handshake',
          '#10b981',
          'Offre de coursier reçue',
          `${driver.name} propose ${bidPrice} DH sur #${delivery.trackingNumber}`
        );

        return updated;
      });
    },
    [addNotification, showToast]
  );

  const addDelivery = useCallback(
    (newDelivery) => {
      const enriched = {
        ...newDelivery,
        clientId: newDelivery.clientId || user?.id || null,
      };
      setDeliveriesState((prev) => {
        const updated = [enriched, ...prev];
        if (USE_MOCKS) {
          localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(updated));
        }
        return updated;
      });

      playNotificationChime('success');
      showToast(
        'Publication réussie !',
        `Votre livraison #${newDelivery.trackingNumber} est publiée. Les livreurs reçoivent la notification.`,
        'success'
      );

      if (USE_MOCKS) {
        setTimeout(() => {
          simulateIncomingDriverBid(enriched.id);
        }, 4500);
      }
    },
    [showToast, simulateIncomingDriverBid, user]
  );

  const boostOffer = useCallback(
    (colisId, delta = 10) => {
      setDeliveriesState((prev) => {
        const updated = prev.map((d) =>
          d.id === colisId ? { ...d, budgetSuggested: (d.budgetSuggested || 100) + delta } : d
        );
        if (USE_MOCKS) {
          localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(updated));
        }
        return updated;
      });
      playNotificationChime('ping');
      showToast(
        'Offre augmentée !',
        `Votre offre a été augmentée de +${delta} DH. Les livreurs reçoivent la priorité !`,
        'info'
      );
      if (USE_MOCKS) {
        setTimeout(() => {
          simulateIncomingDriverBid(colisId);
        }, 1800);
      }
    },
    [showToast, simulateIncomingDriverBid]
  );

  const declineOffer = useCallback(
    (colisId, offerId) => {
      setDeliveriesState((prev) => {
        const updated = prev.map((d) => {
          if (d.id === colisId && d.offers) {
            return {
              ...d,
              offers: d.offers.map((o) => (o.id === offerId ? { ...o, status: 'declined' } : o)),
            };
          }
          return d;
        });
        if (USE_MOCKS) {
          localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(updated));
        }
        return updated;
      });
      playNotificationChime('ping');
      showToast('Offre déclinée', "Vous avez refusé cette offre. Le radar continue d'émettre.", 'warning');
    },
    [showToast]
  );

  const acceptOffer = useCallback(
    (colisId, offerId) => {
      setDeliveriesState((prev) => {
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
                lat: d.originCoords?.lat ?? 33.5731,
                lng: d.originCoords?.lng ?? -7.5898,
                progressPercent: 10,
                currentSpeed: '65 km/h',
                etaMinutes: 35,
                distanceLeftKm: 45,
                currentStepText: `Colis pris en charge par ${offer.driverName}. Départ de ${d.originCity} !`,
              },
              offers: d.offers.map((o) => (o.id === offerId ? { ...o, status: 'accepted' } : o)),
            };
          }
          return d;
        });
        if (USE_MOCKS) {
          localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(updated));
        }
        return updated;
      });

      closeAllModals();
      playNotificationChime('success');
      showToast('Offre validée !', 'Course acceptée. Le livreur est notifié et le suivi GPS est activé.', 'success');
      setTimeout(() => {
        openGpsTracking(colisId);
      }, 600);
    },
    [closeAllModals, openGpsTracking, showToast]
  );

  const submitDriverBid = useCallback(
    (colisId, price, vehicle, deliveryTime, comment) => {
      setDeliveriesState((prev) => {
        const updated = prev.map((d) => {
          if (d.id === colisId) {
            const newOffer = {
              id: `off_${Date.now()}`,
              driverId: user?.id || 'drv_1',
              driverName: user?.name || 'Livreur O\'liv',
              driverRating: user?.rating || 5.0,
              driverAvatar: user?.avatar || getDefaultAvatar('driver'),
              price: parseInt(price, 10),
              vehicle,
              estimatedDeliveryTime: deliveryTime,
              comment: comment || 'Je prends en charge votre colis dès maintenant.',
              status: 'pending',
              date: "À l'instant",
            };
            return {
              ...d,
              offers: [newOffer, ...(d.offers || [])],
            };
          }
          return d;
        });
        if (USE_MOCKS) {
          localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(updated));
        }
        return updated;
      });

      closeAllModals();
      playNotificationChime('success');
      showToast('Offre transmise !', `Votre offre de ${price} DH a été envoyée au client.`, 'success');
    },
    [closeAllModals, user, showToast]
  );

  const completeDeliveryWithOtp = useCallback(
    (colisId, otpCode) => {
      const delivery = deliveries.find((d) => d.id === colisId);
      if (!delivery) return false;

      if (otpCode === delivery.otpCode || (USE_MOCKS && (otpCode === '4829' || otpCode === '1234'))) {
        setDeliveriesState((prev) => {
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
                      currentStepText: 'Colis remis en main propre et validé par code OTP !',
                    }
                  : null,
              };
            }
            return d;
          });
          if (USE_MOCKS) {
            localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(updated));
          }
          return updated;
        });
        playNotificationChime('success');
        showToast('Félicitations !', 'Livraison terminée. Le règlement en Cash en main propre a été confirmé.', 'success');
        return true;
      }

      playNotificationChime('warning');
      showToast(
        'Code OTP Incorrect',
        `Le code saisi (${otpCode}) ne correspond pas. Demandez le bon code 4 chiffres.`,
        'warning'
      );
      return false;
    },
    [deliveries, showToast]
  );

  const value = useMemo(
    () => ({
      deliveries,
      setDeliveries: saveDeliveries,
      refreshDeliveries,
      addDelivery,
      boostOffer,
      declineOffer,
      acceptOffer,
      submitDriverBid,
      completeDeliveryWithOtp,
      simulateIncomingDriverBid,
      canUserCreateDelivery,
      getClientActiveDelivery,
      openCreateModal,
      openBiddingModal,
    }),
    [
      deliveries,
      saveDeliveries,
      refreshDeliveries,
      addDelivery,
      boostOffer,
      declineOffer,
      acceptOffer,
      submitDriverBid,
      completeDeliveryWithOtp,
      simulateIncomingDriverBid,
      canUserCreateDelivery,
      getClientActiveDelivery,
      openCreateModal,
      openBiddingModal,
    ]
  );

  return <DeliveriesContext.Provider value={value}>{children}</DeliveriesContext.Provider>;
};

export default DeliveriesProvider;
