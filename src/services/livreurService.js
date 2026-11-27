import api from '../api/axios';

export const livreurService = {
  /**
   * Bascule le statut En ligne / Hors ligne du livreur
   * @param {boolean} enLigne
   * @returns {Promise<ProfilLivreurResponse>}
   */
  async basculerDisponibilite(enLigne) {
    const response = await api.patch('/livreur/disponibilite', { enLigne });
    return response.data;
  },

  /**
   * Envoi de la position GPS en temps réel
   * @param {{ latitude: number, longitude: number, capDegres?: number, vitesseKmh?: number }} position
   * @returns {Promise<TrackingPositionEvent>}
   */
  async actualiserPositionGps(position) {
    const response = await api.post('/livreur/position', position);
    return response.data;
  },

  /**
   * Liste des offres de courses en attente de réponse (avec décompte du timer)
   * @returns {Promise<OffreCourseLivreurResponse[]>}
   */
  async listerOffresEnAttente() {
    const response = await api.get('/livreur/offres');
    return response.data;
  },

  /**
   * Accepter ou refuser une offre de course
   * @param {string} offreId UUID de l'offre
   * @param {boolean} acceptee
   * @param {string} [motifRefus]
   * @returns {Promise<OffreCourseLivreurResponse>}
   */
  async repondreOffre(offreId, acceptee, motifRefus = null) {
    const response = await api.post(`/livreur/offres/${offreId}/repondre`, {
      acceptee,
      motifRefus,
    });
    return response.data;
  },

  /**
   * Confirme la prise en charge (collecte) du colis avec preuve
   * @param {string} commandeId UUID de la commande
   * @param {{ typePreuve: string, valeurOuFichierUrl: string, latitudeCapture: number, longitudeCapture: number }} preuve
   */
  async confirmerCollecte(commandeId, preuve) {
    const response = await api.post(`/livreur/commandes/${commandeId}/collecte`, preuve);
    return response.data;
  },

  /**
   * Démarre la phase de livraison active et génère le code PIN OTP destinataire
   * @param {string} commandeId UUID de la commande
   */
  async demarrerLivraison(commandeId) {
    const response = await api.post(`/livreur/commandes/${commandeId}/demarrer-livraison`);
    return response.data;
  },

  /**
   * Confirme la remise effective (livraison) et clôture la course avec preuve (PIN, signature, etc.)
   * @param {string} commandeId UUID de la commande
   * @param {{ typePreuve: string, valeurOuFichierUrl: string, latitudeCapture: number, longitudeCapture: number }} preuve
   */
  async confirmerLivraison(commandeId, preuve) {
    const response = await api.post(`/livreur/commandes/${commandeId}/livrer`, preuve);
    return response.data;
  },

  /**
   * Déclare un incident ou un échec pendant la course
   * @param {string} commandeId UUID de la commande
   * @param {{ motif: string, description: string, pieceJointePhotoUrl?: string }} incidentData
   */
  async declarerIncident(commandeId, incidentData) {
    const response = await api.post(`/livreur/commandes/${commandeId}/incidents`, incidentData);
    return response.data;
  },
};

export default livreurService;
