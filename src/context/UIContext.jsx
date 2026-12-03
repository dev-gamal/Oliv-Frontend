import { useCallback, useMemo, useReducer, useState } from 'react';
import {
  ModalContext,
  NotificationContext,
  ToastActionsContext,
  ToastStateContext,
} from './uiContextDef';

const INITIAL_MODAL_STATE = {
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
  routePickerFocus: 'origin',
};

function modalReducer(state, action) {
  switch (action.type) {
    case 'OPEN_CREATE':
      return { ...state, create: true, createDefaultSize: action.size || 'medium' };
    case 'OPEN_CLIENT_LIMIT':
      return { ...state, clientLimit: true, limitShipment: action.shipment || null };
    case 'OPEN_OFFERS':
      return { ...state, offers: true, offersColisId: action.colisId };
    case 'OPEN_BIDDING':
      return { ...state, bidding: true, biddingColisId: action.colisId };
    case 'OPEN_GPS':
      return { ...state, gps: true, gpsColisId: action.colisId };
    case 'OPEN_RECEIPT':
      return { ...state, receipt: true, receiptColisId: action.colisId };
    case 'OPEN_RATE':
      return { ...state, rate: true, rateColisId: action.colisId };
    case 'OPEN_CHAT':
      return { ...state, chat: true, chatColisId: action.colisId, chatOfferId: action.offerId };
    case 'OPEN_ROUTE_PICKER':
      return { ...state, routePicker: true, routePickerFocus: action.focus || 'origin' };
    case 'CLOSE_ROUTE_PICKER':
      return { ...state, routePicker: false };
    case 'CLOSE_ALL':
      return { ...INITIAL_MODAL_STATE };
    default:
      return state;
  }
}

export const UIProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [modalState, dispatchModal] = useReducer(modalReducer, INITIAL_MODAL_STATE);
  const [routePickerCustom, setRoutePickerCustom] = useState(null);

  const showToast = useCallback((title, message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const addNotification = useCallback((icon, color, title, text) => {
    setNotifications((prev) => [
      { id: Date.now() + Math.random(), icon, color, title, text, time: "À l'instant" },
      ...prev,
    ]);
  }, []);

  const openCreateModalRaw = useCallback((size = 'medium') => {
    dispatchModal({ type: 'OPEN_CREATE', size });
  }, []);

  const openClientLimitModal = useCallback((shipment) => {
    dispatchModal({ type: 'OPEN_CLIENT_LIMIT', shipment });
  }, []);

  const openOffersModal = useCallback((colisId) => {
    dispatchModal({ type: 'OPEN_OFFERS', colisId });
  }, []);

  const openBiddingModalRaw = useCallback((colisId) => {
    dispatchModal({ type: 'OPEN_BIDDING', colisId });
  }, []);

  const openGpsTracking = useCallback((colisId) => {
    dispatchModal({ type: 'OPEN_GPS', colisId });
  }, []);

  const openReceiptModal = useCallback((colisId) => {
    dispatchModal({ type: 'OPEN_RECEIPT', colisId });
  }, []);

  const openRateDriverModal = useCallback((colisId) => {
    dispatchModal({ type: 'OPEN_RATE', colisId });
  }, []);

  const openNegotiationChat = useCallback((colisId, offerId) => {
    dispatchModal({ type: 'OPEN_CHAT', colisId, offerId });
  }, []);

  const openRoutePickerModal = useCallback((focus = 'origin') => {
    dispatchModal({ type: 'OPEN_ROUTE_PICKER', focus });
  }, []);

  const closeRoutePickerModal = useCallback(() => {
    dispatchModal({ type: 'CLOSE_ROUTE_PICKER' });
  }, []);

  const closeAllModals = useCallback(() => {
    dispatchModal({ type: 'CLOSE_ALL' });
  }, []);

  const toastStateValue = useMemo(() => ({ toasts }), [toasts]);
  const toastActionsValue = useMemo(() => ({ showToast }), [showToast]);

  const notificationValue = useMemo(
    () => ({
      notifications,
      isNotificationsOpen,
      setIsNotificationsOpen,
      addNotification,
    }),
    [notifications, isNotificationsOpen, addNotification]
  );

  const modalValue = useMemo(
    () => ({
      modalState,
      openCreateModalRaw,
      openClientLimitModal,
      openOffersModal,
      openBiddingModalRaw,
      openGpsTracking,
      openReceiptModal,
      openRateDriverModal,
      openNegotiationChat,
      openRoutePickerModal,
      closeRoutePickerModal,
      closeAllModals,
      routePickerCustom,
      setRoutePickerCustom,
    }),
    [
      modalState,
      openCreateModalRaw,
      openClientLimitModal,
      openOffersModal,
      openBiddingModalRaw,
      openGpsTracking,
      openReceiptModal,
      openRateDriverModal,
      openNegotiationChat,
      openRoutePickerModal,
      closeRoutePickerModal,
      closeAllModals,
      routePickerCustom,
    ]
  );

  return (
    <ToastActionsContext.Provider value={toastActionsValue}>
      <ToastStateContext.Provider value={toastStateValue}>
        <NotificationContext.Provider value={notificationValue}>
          <ModalContext.Provider value={modalValue}>{children}</ModalContext.Provider>
        </NotificationContext.Provider>
      </ToastStateContext.Provider>
    </ToastActionsContext.Provider>
  );
};

export default UIProvider;
