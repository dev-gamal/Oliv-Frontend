import api, { performSingleFlightRefresh } from '../api/axios';
import bareApi from '../api/bareAxios';
import { STORAGE_KEYS } from '../constants';
import { clearAccessToken, getAccessToken, setAccessToken } from './tokenStore';

const USER_KEY = STORAGE_KEYS.AUTH_USER;
const LEGACY_TOKEN_KEY = 'oliv_token';
const LEGACY_USER_KEY = 'oliv_user';

export const authService = {
  /**
   * Connexion avec téléphone/email et mot de passe
   * @param {{ identifiant: string, motDePasse: string }} credentials
   * @returns {Promise<AuthResponse>}
   */
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    if (response.data?.accessToken) {
      this.saveSession(response.data);
    }
    return response.data;
  },

  /**
   * Inscription d'un nouvel utilisateur
   * @param {{ nomComplet: string, telephone: string, email?: string, motDePasse: string, role: string, cguAcceptees: boolean }} data
   * @returns {Promise<AuthResponse>}
   */
  async register(data) {
    const response = await api.post('/auth/register', data);
    if (response.data?.accessToken) {
      this.saveSession(response.data);
    }
    return response.data;
  },

  /**
   * Renouvelle l'accessToken via le cookie HttpOnly de refresh (instance bareApi sans intercepteur)
   * @returns {Promise<AuthResponse>}
   */
  async refreshSession() {
    return performSingleFlightRefresh();
  },

  /**
   * Enregistre l'accessToken en mémoire et les métadonnées non sensibles sous oliv_auth_user.
   * Nettoie aussi les anciennes clés héritées si présentes.
   */
  saveSession(authResponse) {
    setAccessToken(authResponse.accessToken);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
    localStorage.removeItem(LEGACY_USER_KEY);
    localStorage.setItem(
      USER_KEY,
      JSON.stringify({
        utilisateurId: authResponse.utilisateurId,
        nomComplet: authResponse.nomComplet,
        role: authResponse.role,
      })
    );
  },

  /**
   * Déconnexion complète (révoque la famille de refresh tokens côté serveur et purge la session locale)
   */
  async logout() {
    clearAccessToken();
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
    try {
      await bareApi.post('/auth/logout', null);
    } catch {
      // Déconnexion locale déjà effectuée même si le backend est inaccessible
    }
  },

  /**
   * Récupère le token JWT actuel en mémoire
   */
  getToken() {
    return getAccessToken();
  },

  /**
   * Récupère les métadonnées de l'utilisateur authentifié (oliv_auth_user)
   */
  getCurrentUser() {
    const userStr = localStorage.getItem(USER_KEY);
    try {
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  },

  /**
   * Vérifie si un utilisateur possède un accessToken actif en mémoire
   */
  isAuthenticated() {
    return Boolean(getAccessToken());
  },
};

export default authService;
