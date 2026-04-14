import { createContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../api/index.js";
import {
  authChangeEvent,
  clearAuthState,
  getStoredToken,
  getStoredUser,
  persistAuthState,
} from "../utils/storage.js";
import { getTokenExpiry, isRollNumberValid } from "../utils/format.js";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getStoredToken());
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(Boolean(getStoredToken()));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return undefined;
    }

    const expiry = getTokenExpiry(token);
    if (!expiry || expiry <= Date.now()) {
      clearAuthState();
      setToken(null);
      setUser(null);
      setLoading(false);
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      clearAuthState();
      setToken(null);
      setUser(null);
    }, expiry - Date.now());

    authApi
      .me()
      .then(({ data }) => {
        setUser(data.user);
      })
      .catch(() => {
        clearAuthState();
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));

    return () => window.clearTimeout(timeout);
  }, [token]);

  useEffect(() => {
    const syncAuth = () => {
      setToken(getStoredToken());
      setUser(getStoredUser());
    };

    window.addEventListener(authChangeEvent, syncAuth);
    return () => window.removeEventListener(authChangeEvent, syncAuth);
  }, []);

  const login = async (payload) => {
    if (!isRollNumberValid(payload.rollNumber)) {
      throw new Error("Roll number must be 10 digits and start with 2023 or 2024.");
    }

    const { data } = await authApi.login(payload);
    persistAuthState(data.token, data.user);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const signup = async (payload) => {
    if (!isRollNumberValid(payload.rollNumber)) {
      throw new Error("Roll number must be 10 digits and start with 2023 or 2024.");
    }

    const { data } = await authApi.signup(payload);
    persistAuthState(data.token, data.user);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    clearAuthState();
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      login,
      signup,
      logout,
    }),
    [token, user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
