const TOKEN_KEY = "campus-lost-found-token";
const USER_KEY = "campus-lost-found-user";
const THEME_KEY = "campus-lost-found-theme";
const AUTH_EVENT = "campus-lost-found-auth-change";

export const persistAuthState = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(AUTH_EVENT));
};

export const clearAuthState = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
};

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

export const getStoredUser = () => {
  const value = localStorage.getItem(USER_KEY);
  return value ? JSON.parse(value) : null;
};

export const getStoredTheme = () => localStorage.getItem(THEME_KEY) || "light";
export const setStoredTheme = (theme) => localStorage.setItem(THEME_KEY, theme);
export const authChangeEvent = AUTH_EVENT;
