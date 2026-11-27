import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:8080/ws';

class WebSocketService {
  constructor() {
    this.client = null;
    this.connected = false;
    this.pendingSubscriptions = [];
    this.activeSubscriptions = new Map();
  }

  /**
   * Initialise et connecte le client STOMP via SockJS
   * @param {Function} [onConnectedCallback]
   */
  connect(onConnectedCallback) {
    if (this.client && this.client.active) {
      if (onConnectedCallback) onConnectedCallback();
      return;
    }

    this.client = new Client({
      webSocketFactory: () => new SockJS(WS_URL),
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      onConnect: () => {
        this.connected = true;
        // Exécute les souscriptions en attente
        this.pendingSubscriptions.forEach(({ topic, callback, id }) => {
          this._doSubscribe(topic, callback, id);
        });
        this.pendingSubscriptions = [];

        if (onConnectedCallback) {
          onConnectedCallback();
        }
      },
      onDisconnect: () => {
        this.connected = false;
      },
      onStompError: (frame) => {
        console.error('Erreur STOMP WebSocket:', frame.headers['message'], frame.body);
      },
    });

    this.client.activate();
  }

  /**
   * Souscription interne
   */
  _doSubscribe(topic, callback, id) {
    if (!this.client || !this.connected) return;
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

  /**
   * S'abonne aux mises à jour de position d'une commande par son token
   * @param {string} tokenSuivi
   * @param {Function} onPositionReceived
   * @returns {string} ID de la souscription pour se désabonner
   */
  subscribeToTracking(tokenSuivi, onPositionReceived) {
    const topic = `/topic/suivi/${tokenSuivi}`;
    const id = `tracking_${tokenSuivi}`;

    if (this.connected) {
      this._doSubscribe(topic, onPositionReceived, id);
    } else {
      this.pendingSubscriptions.push({ topic, callback: onPositionReceived, id });
      this.connect();
    }

    return id;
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

    if (this.connected) {
      this._doSubscribe(topic, onZoneEventReceived, id);
    } else {
      this.pendingSubscriptions.push({ topic, callback: onZoneEventReceived, id });
      this.connect();
    }

    return id;
  }

  /**
   * Se désabonne d'un canal spécifique
   * @param {string} id
   */
  unsubscribe(id) {
    const sub = this.activeSubscriptions.get(id);
    if (sub) {
      sub.unsubscribe();
      this.activeSubscriptions.delete(id);
    }
    this.pendingSubscriptions = this.pendingSubscriptions.filter((p) => p.id !== id);
  }

  /**
   * Ferme proprement la connexion WebSocket
   */
  disconnect() {
    if (this.client) {
      this.client.deactivate();
      this.client = null;
      this.connected = false;
      this.activeSubscriptions.clear();
      this.pendingSubscriptions = [];
    }
  }
}

export const websocketService = new WebSocketService();
export default websocketService;
