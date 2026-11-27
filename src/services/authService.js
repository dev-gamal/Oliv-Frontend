import api from '../api/axios';

const TOKEN_KEY = 'oliv_token';
const USER_KEY = 'oliv_user';

export const authService = {
  /**
   * Connexion avec téléphone/email et mot de passe
   * @param {{ identifiant: string, motDePasse: string }} credentials
   * @returns {Promise<AuthResponse>}
   */
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    if (response.data && response.data.accessToken) {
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
    if (response.data && response.data.accessToken) {
      this.saveSession(response.data);
    }
    return response.data;
  },

  /**
   * Enregistre le token et les données utilisateur dans le stockage local
   */
  saveSession(authResponse) {
    localStorage.setItem(TOKEN_KEY, authResponse.accessToken);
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
   * Déconnexion locale
   */
  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  /**
   * Récupère le token JWT actuel
   */
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  /**
   * Récupère les données de l'utilisateur connecté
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
   * Vérifie si un utilisateur est authentifié
   */
  isAuthenticated() {
    return Boolean(this.getToken());
  },
};

export default authService;
