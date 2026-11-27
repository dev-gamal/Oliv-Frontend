import api from '../api/axios';

export const dispatchService = {
  /**
   * Liste les commandes filtrées par zone et par statut pour le dispatch
   * @param {string} zone Ex: "ZONE_PILOTE_MAROC"
   * @param {string} [statut="EN_RECHERCHE_LIVREUR"]
   */
  async listerCommandes(zone, statut = 'EN_RECHERCHE_LIVREUR') {
    const response = await api.get('/dispatch/commandes', {
      params: { zone, statut },
    });
    return response.data;
  },

  /**
   * Obtient la liste des livreurs éligibles et classés par score/proximité pour une commande
   * @param {string} commandeId UUID de la commande
   */
  async listerCandidats(commandeId) {
    const response = await api.get(`/dispatch/commandes/${commandeId}/candidats`);
    return response.data;
  },

  /**
   * Envoi manuel d'une proposition de course à un livreur
   * @param {string} commandeId UUID de la commande
   * @param {string} profilLivreurId UUID du profil livreur
   */
  async envoyerOffre(commandeId, profilLivreurId) {
    const response = await api.post('/dispatch/offres', {
      commandeId,
      profilLivreurId,
    });
    return response.data;
  },

  /**
   * Validation de l'onboarding et des pièces KYC d'un livreur (rôle ADMIN)
   * @param {string} profilLivreurId UUID du profil livreur
   * @param {string} motif Motif ou note d'approbation
   */
  async validerKycLivreur(profilLivreurId, motif = 'Documents conformes') {
    const response = await api.patch(`/dispatch/livreurs/${profilLivreurId}/valider-kyc`, {
      motif,
    });
    return response.data;
  },
};

export default dispatchService;
