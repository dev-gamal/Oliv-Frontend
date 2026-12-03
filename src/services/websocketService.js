import { Client } from '@stomp/stompjs';
import { getAccessToken } from './tokenStore';

function resolveBrokerUrl() {
  const raw = import.meta.env.VITE_WS_URL || 'ws://localhost:8080/ws';
  if (raw.startsWith('https://')) return `wss://${raw.slice(8)}`;
  if (raw.startsWith('http://')) return `ws://${raw.slice(7)}`;
  return raw;
}

class WebSocketService {
  constructor() {
    this.client = null;
    this.connected = false;
    // Registre permanent des souscriptions : préservé entre les reconnexions
    this.registry = new Map();
    this.activeSubscriptions = new Map();
    this.statusListeners = new Set();
    this.status = 'disconnected';
  }

  _setStatus(nextStatus) {
    this.status = nextStatus;
    this.statusListeners.forEach((listener) => {
      try {
        listener(nextStatus);
      } catch {
        // ignore listener errors
      }
    });
  }

  onStatusChange(listener) {
    this.statusListeners.add(listener);
    listener(this.status);
    return () => this.statusListeners.delete(listener);
  }

  /**
   * Initialise et connecte le client STOMP via WebSocket natif
   * @param {Function} [onConnectedCallback]
   */
  connect(onConnectedCallback) {
    if (this.client && this.client.active) {
      if (this.connected && onConnectedCallback) {
        onConnectedCallback();
      }
      return;
    }

    this._setStatus('connecting');

    this.client = new Client({
      brokerURL: resolveBrokerUrl(),
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      beforeConnect: () => {
        const token = getAccessToken();
        this.client.connectHeaders = token ? { Authorization: `Bearer ${token}` } : {};
      },
      onConnect: () => {
        this.connected = true;
        this.activeSubscriptions.clear();
        this._setStatus('connected');

        // Rejoue toutes les souscriptions du registre à chaque connexion / reconnexion
        this.registry.forEach(({ topic, callback }, id) => {
          this._doSubscribe(topic, callback, id);
        });

        if (onConnectedCallback) {
          onConnectedCallback();
        }
      },
      onDisconnect: () => {
        this.connected = false;
        this.activeSubscriptions.clear();
        this._setStatus('disconnected');
      },
      onWebSocketClose: () => {
        this.connected = false;
        this.activeSubscriptions.clear();
        if (this.client?.active) {
          this._setStatus('reconnecting');
        } else {
          this._setStatus('disconnected');
        }
      },
      onStompError: (frame) => {
        console.error('Erreur STOMP WebSocket:', frame.headers['message'], frame.body);
      },
    });

    this.client.activate();
  }

  /**
   * Souscription interne STOMP (remplace tout handle périmé avec le même id)
   */
  _doSubscribe(topic, callback, id) {
    if (!this.client || !this.connected) return;

    const existing = this.activeSubscriptions.get(id);
    if (existing) {
      try {
        existing.unsubscribe();
      } catch {
        // ignore stale handle
      }
    }

    const subscription = this.client.subscribe(topic, (message) => {
      try {
        const payload = JSON.parse(message.body);
        callback(payload);
      } catch {
        callback(message.body);
      }
    });
    this.activeSubscriptions.set(id, subscription);
  }

  _registerAndSubscribe(id, topic, callback) {
    this.registry.set(id, { topic, callback });
    if (this.connected) {
      this._doSubscribe(topic, callback, id);
    } else {
      this.connect();
    }
    return id;
  }

  /**
   * S'abonne aux mises à jour de position d'une commande par son token
   * @param {string} tokenSuivi
   * @param {Function} onPositionReceived
   * @returns {string} ID de la souscription pour se désabonner
   */
  subscribeToTracking(tokenSuivi, onPositionReceived) {
    const topic = `/topic/suivi/${tokenSuivi}`;
    const id = `tracking_${tokenSuivi}`;
    return this._registerAndSubscribe(id, topic, onPositionReceived);
  }

  /**
   * S'abonne aux événements de position de toute une zone (pour le Dispatch)
   * @param {string} zone Ex: "ZONE_PILOTE_MAROC"
   * @param {Function} onZoneEventReceived
   * @returns {string}
   */
  subscribeToDispatchZone(zone, onZoneEventReceived) {
    const topic = `/topic/dispatch/zone/${zone}`;
    const id = `dispatch_${zone}`;
    return this._registerAndSubscribe(id, topic, onZoneEventReceived);
  }

  /**
   * Se désabonne définitivement d'un canal spécifique
   * @param {string} id
   */
  unsubscribe(id) {
    this.registry.delete(id);
    const sub = this.activeSubscriptions.get(id);
    if (sub) {
      try {
        sub.unsubscribe();
      } catch {
        // ignore
      }
      this.activeSubscriptions.delete(id);
    }
  }

  /**
   * Ferme proprement la connexion WebSocket
   */
  disconnect() {
    this.registry.clear();
    this.activeSubscriptions.clear();
    if (this.client) {
      this.client.deactivate();
      this.client = null;
    }
    this.connected = false;
    this._setStatus('disconnected');
  }
}

export const websocketService = new WebSocketService();
export default websocketService;
