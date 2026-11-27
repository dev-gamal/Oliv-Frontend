import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

/**
 * Instance Axios configurée pour l'API REST O'Liv (Spring Boot)
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 15000,
});

/**
 * Intercepteur de requête : injecte automatiquement le token JWT Bearer
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('oliv_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Intercepteur de réponse : normalise les erreurs Spring Boot (ApiErrorResponse)
 * et gère la déconnexion automatique en cas de 401.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      // Gestion de la session expirée / invalide (401)
      if (status === 401) {
        localStorage.removeItem('oliv_token');
        localStorage.removeItem('oliv_user');
        window.dispatchEvent(new CustomEvent('oliv:auth-expired'));
      }

      // Formatage du message d'erreur enrichi issu d'ApiErrorResponse
      const apiMessage = data?.message || data?.error || 'Une erreur est survenue sur le serveur.';
      const validationErrors = data?.validationErrors || null;

      const enhancedError = new Error(apiMessage);
      enhancedError.status = status;
      enhancedError.code = data?.code || null;
      enhancedError.validationErrors = validationErrors;
      enhancedError.raw = data;

      return Promise.reject(enhancedError);
    } else if (error.request) {
      // Pas de réponse du serveur (réseau coupé ou backend arrêté)
      const networkError = new Error('Impossible de contacter le serveur O\'Liv. Vérifiez votre connexion.');
      networkError.status = 0;
      return Promise.reject(networkError);
    }

    return Promise.reject(error);
  }
);

export default api;
