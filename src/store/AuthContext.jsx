// Pružatelj stanja prijave (useReducer + Context), odvojen od stanja podataka:
// promjena prijave ne iscrtava ponovno komponente koje čitaju samo podatke, i obrnuto.
import { createContext, useMemo, useReducer } from "react";
import { authReducer, createInitialAuthState } from "./authReducer.js";
import { authStorage } from "../services/authStorage.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Treći argument (lijena inicijalizacija): localStorage se čita samo jednom, pri prvom iscrtavanju.
  const [state, dispatch] = useReducer(authReducer, null, () => createInitialAuthState(authStorage.read()));
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
