import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

/**
 * Instance Axios nue (sans intercepteurs ni header Bearer) dédiée à /auth/refresh
 * et /auth/logout afin d'éviter toute boucle de ré-entrée sur 401.
 */
export const bareApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 15000,
});

export default bareApi;
