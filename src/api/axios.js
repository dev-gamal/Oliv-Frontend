import axios from 'axios';
import bareApi from './bareAxios';
import { STORAGE_KEYS } from '../constants';
import { clearAccessToken, getAccessToken, setAccessToken } from '../services/tokenStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

/**
 * Instance Axios configurée pour l'API REST O'Liv (Spring Boot)
 * withCredentials: true permet l'envoi du cookie HttpOnly de refresh sur /api/auth/*
 * tout en injectant l'accessToken en mémoire dans le header Authorization.
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 15000,
});

// Single-flight promise partagée : toutes les requêtes 401 concurrentes attendent le même refresh
let refreshPromise = null;

function isAuthBypassUrl(url = '') {
  return (
    url.includes('/auth/login') ||
    url.includes('/auth/register') ||
    url.includes('/auth/refresh') ||
    url.includes('/auth/logout')
  );
}

export async function performSingleFlightRefresh() {
  if (!refreshPromise) {
    refreshPromise = bareApi
      .post('/auth/refresh', null)
      .then((res) => {
        const data = res?.data;
        if (!data?.accessToken) {
          throw new Error('Refresh response missing accessToken');
        }
        setAccessToken(data.accessToken);
        localStorage.setItem(
          STORAGE_KEYS.AUTH_USER,
          JSON.stringify({
            utilisateurId: data.utilisateurId,
            nomComplet: data.nomComplet,
            role: data.role,
          })
        );
        window.dispatchEvent(new CustomEvent('oliv:auth-refreshed', { detail: data }));
        return data;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

/**
 * Intercepteur de requête : injecte le token JWT Bearer depuis la mémoire
 */
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Intercepteur de réponse :
 * - Tente un refresh single-flight (via bareApi) sur 401 avant de déconnecter la session réelle
 * - Ne touche jamais à oliv_demo_user
 * - Normalise les erreurs Spring Boot (ApiErrorResponse)
 */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthBypassUrl(originalRequest.url)
    ) {
      originalRequest._retry = true;
      try {
        const refreshed = await performSingleFlightRefresh();
        originalRequest.headers.Authorization = `Bearer ${refreshed.accessToken}`;
        return api(originalRequest);
      } catch {
        clearAccessToken();
        localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
        window.dispatchEvent(new CustomEvent('oliv:auth-expired'));
      }
    } else if (error.response?.status === 401 && !isAuthBypassUrl(originalRequest?.url)) {
      clearAccessToken();
      localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
      window.dispatchEvent(new CustomEvent('oliv:auth-expired'));
    }

    if (error.response) {
      const { status, data } = error.response;
      const apiMessage = data?.message || data?.error || 'Une erreur est survenue sur le serveur.';
      const validationErrors = data?.validationErrors || null;

      const enhancedError = new Error(apiMessage);
      enhancedError.status = status;
      enhancedError.code = data?.code || null;
      enhancedError.validationErrors = validationErrors;
      enhancedError.raw = data;

      return Promise.reject(enhancedError);
    }

    if (error.request) {
      const networkError = new Error("Impossible de contacter le serveur O'Liv. Vérifiez votre connexion.");
      networkError.status = 0;
      return Promise.reject(networkError);
    }

    return Promise.reject(error);
  }
);

export default api;
