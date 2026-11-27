import api from '../api/axios';

export const suiviService = {
  /**
   * Consultation publique du statut de la livraison par le destinataire (sans compte)
   * @param {string} token Token unique de suivi
   * @returns {Promise<SuiviDestinatairePublicResponse>}
   */
  async suivreCommande(token) {
    const response = await api.get(`/public/suivi/${token}`);
    return response.data;
  },

  /**
   * Récupération de la dernière position GPS connue du livreur pour affichage sur carte
   * @param {string} token Token unique de suivi
   * @returns {Promise<TrackingPositionEvent>}
   */
  async obtenirDernierePosition(token) {
    const response = await api.get(`/public/suivi/${token}/position`);
    return response.data;
  },
};

export default suiviService;
