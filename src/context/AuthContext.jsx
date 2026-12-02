import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import authService from '../services/authService';
import { RoleUtilisateur } from '../constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [token, setToken] = useState(() => authService.getToken());
  const [loading, setLoading] = useState(false);

  // Écoute de l'événement global de token expiré / invalide déclenché par Axios
  useEffect(() => {
    const handleAuthExpired = () => {
      setUser(null);
      setToken(null);
    };

    window.addEventListener('oliv:auth-expired', handleAuthExpired);
    return () => window.removeEventListener('oliv:auth-expired', handleAuthExpired);
  }, []);

  const login = useCallback(async (identifiant, motDePasse) => {
    setLoading(true);
    try {
      const response = await authService.login({ identifiant, motDePasse });
      setToken(response.accessToken);
      setUser({
        utilisateurId: response.utilisateurId,
        nomComplet: response.nomComplet,
        role: response.role,
      });
      return response;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (registerData) => {
    setLoading(true);
    try {
      const response = await authService.register(registerData);
      setToken(response.accessToken);
      setUser({
        utilisateurId: response.utilisateurId,
        nomComplet: response.nomComplet,
        role: response.role,
      });
      return response;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setToken(null);
  }, []);

  const role = user?.role || null;

  const value = {
    user,
    token,
    role,
    loading,
    isAuthenticated: Boolean(token),
    login,
    register,
    logout,
    // Helpers rôles
    isExpediteur:
      role === RoleUtilisateur.EXPEDITEUR_PARTICULIER || role === RoleUtilisateur.EXPEDITEUR_PRO,
    isLivreur: role === RoleUtilisateur.LIVREUR,
    isDispatch: role === RoleUtilisateur.OPERATEUR_DISPATCH,
    isFinance: role === RoleUtilisateur.FINANCE,
    isAdmin: role === RoleUtilisateur.ADMIN,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
  }
  return context;
};

export default AuthContext;
