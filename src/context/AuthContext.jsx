import { useState, useEffect, useCallback, useMemo } from 'react';
import authService from '../services/authService';
import { clearAccessToken } from '../services/tokenStore';
import {
  RoleUtilisateur,
  STORAGE_KEYS,
  USE_MOCKS,
  getDefaultAvatar,
  mapBackendRoleToUi,
  mapUiRoleToBackend,
} from '../constants';
import { AuthContext } from './authContextDef';

const DEMO_PROFILES = Object.freeze({
  client: {
    id: 'usr_client_demo',
    name: 'Mehdi Alami',
    phone: '+212 6 61 12 34 56',
    email: 'client@oliv.ma',
    role: 'client',
    city: 'Casablanca',
    deliveriesCount: 8,
  },
  driver: {
    id: 'drv_1',
    name: 'Youssef Bennani',
    phone: '+212 6 61 45 89 23',
    email: 'livreur@oliv.ma',
    role: 'driver',
    city: 'Casablanca',
    vehicle: 'Kangoo Express',
    rating: 4.9,
    deliveriesCount: 142,
  },
  merchant: {
    id: 'usr_merchant_demo',
    name: 'Anas Tazi',
    phone: '+212 6 62 88 19 04',
    email: 'boutique@oliv.ma',
    role: 'merchant',
    storeName: 'Atlas Craft & Mode',
    city: 'Casablanca',
    deliveriesCount: 29,
  },
  admin: {
    id: 'usr_admin_demo',
    name: 'Amine B.',
    phone: '+212 6 63 00 99 88',
    email: 'admin@oliv.ma',
    role: 'admin',
    city: 'Casablanca',
    deliveriesCount: 0,
  },
});

function readDemoUser() {
  if (!USE_MOCKS) return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DEMO_USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(() => authService.getCurrentUser());
  const [token, setToken] = useState(() => authService.getToken());
  const [demoUser, setDemoUserState] = useState(readDemoUser);
  // Au boot (hors mocks), on tente systématiquement un refresh silencieux via cookie HttpOnly
  // pour restaurer la session après F5 ou dans un nouvel onglet avant de résoudre ProtectedRoute.
  const [loading, setLoading] = useState(() => Boolean(!USE_MOCKS && !authService.getToken()));

  useEffect(() => {
    if (USE_MOCKS || token) {
      return undefined;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await authService.refreshSession();
        if (!cancelled) {
          setToken(res.accessToken);
          setAuthUser({
            utilisateurId: res.utilisateurId,
            nomComplet: res.nomComplet,
            role: res.role,
          });
        }
      } catch {
        if (!cancelled) {
          clearAccessToken();
          localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
          setAuthUser(null);
          setToken(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Synchronisation avec les événements Axios (refresh réussi ou expiration)
  useEffect(() => {
    const handleAuthExpired = () => {
      setAuthUser(null);
      setToken(null);
    };
    const handleAuthRefreshed = (event) => {
      const data = event.detail;
      if (data?.accessToken) {
        setToken(data.accessToken);
        setAuthUser({
          utilisateurId: data.utilisateurId,
          nomComplet: data.nomComplet,
          role: data.role,
        });
      }
    };

    window.addEventListener('oliv:auth-expired', handleAuthExpired);
    window.addEventListener('oliv:auth-refreshed', handleAuthRefreshed);
    return () => {
      window.removeEventListener('oliv:auth-expired', handleAuthExpired);
      window.removeEventListener('oliv:auth-refreshed', handleAuthRefreshed);
    };
  }, []);

  const login = useCallback(async (identifiant, motDePasse) => {
    setLoading(true);
    try {
      const response = await authService.login({ identifiant, motDePasse });
      setToken(response.accessToken);
      setAuthUser({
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
      setAuthUser({
        utilisateurId: response.utilisateurId,
        nomComplet: response.nomComplet,
        role: response.role,
      });
      return response;
    } finally {
      setLoading(false);
    }
  }, []);

  const setDemoUser = useCallback((nextDemoUser) => {
    if (!USE_MOCKS) return;
    setDemoUserState(nextDemoUser);
    if (nextDemoUser) {
      localStorage.setItem(STORAGE_KEYS.DEMO_USER, JSON.stringify(nextDemoUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.DEMO_USER);
    }
  }, []);

  const loginAsDemoRole = useCallback(
    (uiRole) => {
      if (!USE_MOCKS) return null;
      const profile = DEMO_PROFILES[uiRole];
      if (!profile) return null;
      const fullProfile = {
        ...profile,
        avatar: getDefaultAvatar(profile.role),
      };
      setDemoUser(fullProfile);
      return fullProfile;
    },
    [setDemoUser]
  );

  const logout = useCallback(async () => {
    await authService.logout();
    setAuthUser(null);
    setToken(null);
    if (USE_MOCKS) {
      localStorage.removeItem(STORAGE_KEYS.DEMO_USER);
      setDemoUserState(null);
    }
  }, []);

  // Source unique de vérité utilisateur (réel prioritaire, sinon démo uniquement si VITE_USE_MOCKS=true)
  const user = useMemo(() => {
    if (authUser && token) {
      const uiRole = mapBackendRoleToUi(authUser.role);
      return {
        id: authUser.utilisateurId,
        name: authUser.nomComplet,
        role: uiRole,
        backendRole: authUser.role,
        avatar: getDefaultAvatar(uiRole),
        isDemo: false,
      };
    }

    if (USE_MOCKS && demoUser) {
      const uiRole = mapBackendRoleToUi(demoUser.role);
      return {
        ...demoUser,
        role: uiRole,
        backendRole: mapUiRoleToBackend(uiRole),
        avatar: demoUser.avatar || getDefaultAvatar(uiRole),
        isDemo: true,
      };
    }

    return null;
  }, [authUser, token, demoUser]);

  const role = user?.role || null;
  const backendRole = user?.backendRole || null;
  const isAuthenticated = Boolean((authUser && token) || (USE_MOCKS && demoUser));

  const value = useMemo(
    () => ({
      user,
      token,
      role,
      backendRole,
      loading,
      isAuthenticated,
      isMocksEnabled: USE_MOCKS,
      login,
      register,
      logout,
      loginAsDemoRole,
      setDemoUser,
      isClient: role === 'client',
      isMerchant: role === 'merchant',
      isDriver: role === 'driver',
      isDispatch: role === 'dispatch' || backendRole === RoleUtilisateur.OPERATEUR_DISPATCH,
      isFinance: role === 'finance' || backendRole === RoleUtilisateur.FINANCE,
      isAdmin: role === 'admin' || backendRole === RoleUtilisateur.ADMIN,
      isExpediteur: role === 'client' || role === 'merchant',
    }),
    [user, token, role, backendRole, loading, isAuthenticated, login, register, logout, loginAsDemoRole, setDemoUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
