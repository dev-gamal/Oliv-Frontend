/**
 * Store mémoire pour l'accessToken JWT.
 * Ne jamais stocker le JWT d'accès dans localStorage (protection XSS) ;
 * la persistance inter-rechargements passe par le cookie HttpOnly de refresh.
 */
let accessToken = null;

export function getAccessToken() {
  return accessToken;
}

export function setAccessToken(token) {
  accessToken = token || null;
}

export function clearAccessToken() {
  accessToken = null;
}
