import api from '../api/axios';

export const commandeService = {
  /**
   * Crée un brouillon de course et calcule le devis tarifaire instantané
   * @param {Object} commandeData
   * @returns {Promise<CommandeExpediteurResponse>}
   */
  async creerEtEstimer(commandeData) {
    const response = await api.post('/expediteur/commandes', commandeData);
    return response.data;
  },

  /**
   * Confirme la commande après validation du devis par l'expéditeur
   * @param {string} id UUID de la commande
   * @returns {Promise<CommandeExpediteurResponse>}
   */
  async confirmer(id) {
    const response = await api.post(`/expediteur/commandes/${id}/confirmer`);
    return response.data;
  },

  /**
   * Signale que la commande est préparée et prête (utile pour restaurants / boutiques)
   * @param {string} id UUID de la commande
   * @returns {Promise<CommandeExpediteurResponse>}
   */
  async signalerPrete(id) {
    const response = await api.patch(`/expediteur/commandes/${id}/prete`);
    return response.data;
  },

  /**
   * Récupère l'historique et les commandes en cours de l'expéditeur connecté
   * @returns {Promise<CommandeExpediteurResponse[]>}
   */
  async listerMesCommandes() {
    const response = await api.get('/expediteur/commandes');
    return response.data;
  },

  /**
   * Détails complets d'une commande expéditeur (statut, livreur, suivi, finances)
   * @param {string} id UUID de la commande
   * @returns {Promise<CommandeExpediteurResponse>}
   */
  async consulterCommande(id) {
    const response = await api.get(`/expediteur/commandes/${id}`);
    return response.data;
  },

  /**
   * Déclaration d'un incident ou d'une anomalie par l'expéditeur
   * @param {string} id UUID de la commande
   * @param {{ motif: string, description: string, pieceJointePhotoUrl?: string }} incidentData
   * @returns {Promise<IncidentResponse>}
   */
  async signalerIncident(id, incidentData) {
    const response = await api.post(`/expediteur/commandes/${id}/incidents`, incidentData);
    return response.data;
  },
};

export default commandeService;
