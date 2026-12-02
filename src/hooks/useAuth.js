// Pristup prijavi iz bilo koje komponente: tko je prijavljen, stanje zahtjeva te radnje login i logout.
// Komponente tako ne moraju znati za dispatch ni za oblik radnji.
import { useCallback, useContext } from "react";
import { AuthContext } from "../store/AuthContext.jsx";
import { login as loginAction, logout as logoutAction } from "../store/authActions.js";

export function useAuth() {
  const store = useContext(AuthContext);
  if (!store) throw new Error("useAuth se može upotrijebiti samo unutar <AuthProvider>.");
  const { state, dispatch } = store;

  const login = useCallback((credentials) => loginAction(dispatch, credentials), [dispatch]);
  const logout = useCallback(() => logoutAction(dispatch), [dispatch]);

  return {
    user: state.user,
    isAuthenticated: Boolean(state.token),
    status: state.status,
    error: state.error,
    login,
    logout,
  };
}
