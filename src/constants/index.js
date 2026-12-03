/**
 * Configuration & constantes partagées O'Liv Maroc
 */
export const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';

export const STORAGE_KEYS = Object.freeze({
  AUTH_USER: 'oliv_auth_user',
  DEMO_USER: 'oliv_demo_user',
  DELIVERIES: 'oliv_deliveries',
  DATA_VERSION: 'oliv_data_version',
  LANG: 'oliv_lang',
});

/**
 * Rôles utilisateurs du backend O'Liv
 */
export const RoleUtilisateur = Object.freeze({
  EXPEDITEUR_PARTICULIER: 'EXPEDITEUR_PARTICULIER',
  EXPEDITEUR_PRO: 'EXPEDITEUR_PRO',
  LIVREUR: 'LIVREUR',
  OPERATEUR_DISPATCH: 'OPERATEUR_DISPATCH',
  FINANCE: 'FINANCE',
  ADMIN: 'ADMIN',
});

/**
 * Mapping officiel entre rôles backend (JWT/Spring) et rôles UI
 */
export const BACKEND_TO_UI_ROLE = Object.freeze({
  EXPEDITEUR_PARTICULIER: 'client',
  EXPEDITEUR_PRO: 'merchant',
  LIVREUR: 'driver',
  OPERATEUR_DISPATCH: 'dispatch',
  FINANCE: 'finance',
  ADMIN: 'admin',
});

export const UI_TO_BACKEND_ROLE = Object.freeze({
  client: RoleUtilisateur.EXPEDITEUR_PARTICULIER,
  merchant: RoleUtilisateur.EXPEDITEUR_PRO,
  driver: RoleUtilisateur.LIVREUR,
  dispatch: RoleUtilisateur.OPERATEUR_DISPATCH,
  finance: RoleUtilisateur.FINANCE,
  admin: RoleUtilisateur.ADMIN,
});

export function mapBackendRoleToUi(role) {
  if (!role) return null;
  return BACKEND_TO_UI_ROLE[role] || role;
}

export function mapUiRoleToBackend(role) {
  if (!role) return null;
  return UI_TO_BACKEND_ROLE[role] || role;
}

export const RoleLabels = Object.freeze({
  [RoleUtilisateur.EXPEDITEUR_PARTICULIER]: 'Expéditeur Particulier',
  [RoleUtilisateur.EXPEDITEUR_PRO]: 'Expéditeur Professionnel',
  [RoleUtilisateur.LIVREUR]: 'Livreur',
  [RoleUtilisateur.OPERATEUR_DISPATCH]: 'Opérateur Dispatch',
  [RoleUtilisateur.FINANCE]: 'Finance & Trésorerie',
  [RoleUtilisateur.ADMIN]: 'Administrateur',
});

/**
 * Avatars par défaut centralisés (évite les URLs dupliquées dans les composants)
 */
export const DEFAULT_AVATARS = Object.freeze({
  client: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  driver: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  merchant: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  admin: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  dispatch: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  finance: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
});

export function getDefaultAvatar(uiRole) {
  return DEFAULT_AVATARS[uiRole] || DEFAULT_AVATARS.client;
}

/**
 * Statuts des commandes
 */
export const StatutCommande = Object.freeze({
  BROUILLON: 'BROUILLON',
  CONFIRMEE: 'CONFIRMEE',
  EN_RECHERCHE_LIVREUR: 'EN_RECHERCHE_LIVREUR',
  OFFRE_ENVOYEE: 'OFFRE_ENVOYEE',
  ACCEPTEE: 'ACCEPTEE',
  EN_ROUTE_COLLECTE: 'EN_ROUTE_COLLECTE',
  COLLECTEE: 'COLLECTEE',
  EN_LIVRAISON: 'EN_LIVRAISON',
  LIVREE: 'LIVREE',
  ECHEC_INCIDENT: 'ECHEC_INCIDENT',
  CLOTUREE: 'CLOTUREE',
  ANNULEE: 'ANNULEE',
});

export const StatutCommandeLabels = Object.freeze({
  [StatutCommande.BROUILLON]: 'Brouillon',
  [StatutCommande.CONFIRMEE]: 'Confirmée',
  [StatutCommande.EN_RECHERCHE_LIVREUR]: 'Recherche de livreur',
  [StatutCommande.OFFRE_ENVOYEE]: 'Offre transmise',
  [StatutCommande.ACCEPTEE]: 'Course acceptée',
  [StatutCommande.EN_ROUTE_COLLECTE]: 'Livreur en route vers la collecte',
  [StatutCommande.COLLECTEE]: 'Colis collecté',
  [StatutCommande.EN_LIVRAISON]: 'En cours de livraison',
  [StatutCommande.LIVREE]: 'Livrée',
  [StatutCommande.ECHEC_INCIDENT]: 'Incident / Échec',
  [StatutCommande.CLOTUREE]: 'Clôturée',
  [StatutCommande.ANNULEE]: 'Annulée',
});

/**
 * Types de demande de livraison
 */
export const TypeDemande = Object.freeze({
  COLIS: 'COLIS',
  DOCUMENT: 'DOCUMENT',
  COMMANDE_COMMERCANT: 'COMMANDE_COMMERCANT',
  RETOUR_ALLER_RETOUR: 'RETOUR_ALLER_RETOUR',
});

export const TypeDemandeLabels = Object.freeze({
  [TypeDemande.COLIS]: 'Colis standard',
  [TypeDemande.DOCUMENT]: 'Pli / Document urgent',
  [TypeDemande.COMMANDE_COMMERCANT]: 'Commande Commerçant (Boutique/Resto)',
  [TypeDemande.RETOUR_ALLER_RETOUR]: 'Aller-Retour',
});

/**
 * Types de véhicule requis
 */
export const TypeVehicule = Object.freeze({
  ECO: 'ECO',
  MOTO: 'MOTO',
  AUTO: 'AUTO',
  PRO: 'PRO',
});

export const TypeVehiculeLabels = Object.freeze({
  [TypeVehicule.ECO]: 'Éco (Vélo)',
  [TypeVehicule.MOTO]: 'Moto / Scooter',
  [TypeVehicule.AUTO]: 'Voiture',
  [TypeVehicule.PRO]: 'Utilitaire PRO',
});

/**
 * Modes de paiement
 */
export const ModePaiement = Object.freeze({
  PREPAIEMENT_EN_LIGNE: 'PREPAIEMENT_EN_LIGNE',
  PAIEMENT_LIVRAISON_COD: 'PAIEMENT_LIVRAISON_COD',
  FACTURATION_MENSUELLE_PRO: 'FACTURATION_MENSUELLE_PRO',
});

export const ModePaiementLabels = Object.freeze({
  [ModePaiement.PREPAIEMENT_EN_LIGNE]: 'Paiement en ligne (Carte)',
  [ModePaiement.PAIEMENT_LIVRAISON_COD]: 'Paiement à la livraison (Cash on Delivery)',
  [ModePaiement.FACTURATION_MENSUELLE_PRO]: 'Facturation mensuelle PRO',
});

/**
 * Types de preuve
 */
export const TypePreuve = Object.freeze({
  CODE_PIN_OTP: 'CODE_PIN_OTP',
  SIGNATURE: 'SIGNATURE',
  PHOTO: 'PHOTO',
  DEROGATION_TRACEE: 'DEROGATION_TRACEE',
});

/**
 * Motifs d'incident
 */
export const MotifIncident = Object.freeze({
  DESTINATAIRE_ABSENT: 'DESTINATAIRE_ABSENT',
  ADRESSE_INCORRECTE: 'ADRESSE_INCORRECTE',
  POINT_COLLECTE_FERME: 'POINT_COLLECTE_FERME',
  COMMANDE_NON_PRETE: 'COMMANDE_NON_PRETE',
  COLIS_REFUSE: 'COLIS_REFUSE',
  COLIS_ENDOMMAGE: 'COLIS_ENDOMMAGE',
  PANNE_VEHICULE: 'PANNE_VEHICULE',
  ACCIDENT: 'ACCIDENT',
  RETARD: 'RETARD',
  AUTRE: 'AUTRE',
});
