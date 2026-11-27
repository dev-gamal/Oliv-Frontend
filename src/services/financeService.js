import api from '../api/axios';

export const financeService = {
  /**
   * Récupère la synthèse financière globale et les KPI (chiffre d'affaires, marges, etc.)
   * @param {number} [chargesFixesMensuellesDh=30000]
   */
  async obtenirSyntheseKpi(chargesFixesMensuellesDh = 30000) {
    const response = await api.get('/finance/kpi', {
      params: { chargesFixesMensuellesDh },
    });
    return response.data;
  },

  /**
   * Exécute un versement financier pour un livreur
   * @param {Object} versementData
   */
  async executerVersement(versementData) {
    const response = await api.post('/finance/versements-livreurs', versementData);
    return response.data;
  },

  /**
   * Crée une nouvelle règle tarifaire horodatée pour une zone et un type de véhicule
   * @param {Object} regleData
   */
  async creerNouvelleVersionTarifaire(regleData) {
    const response = await api.post('/finance/regles-tarifaires', regleData);
    return response.data;
  },

  /**
   * Ajuste exceptionnellement le prix d'une course avec motif obligatoire (audit)
   * @param {string} commandeId UUID de la commande
   * @param {{ nouveauTotalClientDh: number, fraisEchecSuppDh?: number, motifObligatoire: string }} ajustementData
   */
  async ajusterPrixCommande(commandeId, ajustementData) {
    const response = await api.patch(`/finance/commandes/${commandeId}/ajuster-prix`, ajustementData);
    return response.data;
  },
};

export default financeService;
