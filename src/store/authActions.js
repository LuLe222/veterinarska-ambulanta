// Asinkrone radnje prijave. Zahtjev prolazi kroz stanje: LOGIN_START → LOGIN_SUCCESS / LOGIN_FAILURE.
import { AUTH_ACTION } from "./authReducer.js";
import { authService } from "../services/authService.js";
import { authStorage } from "../services/authStorage.js";
import { toApiError } from "../services/apiError.js";

// Vraća true/false kako bi zaslon znao smije li preusmjeriti korisnika dalje.
// Pogreška se ne baca dalje: zaslon je čita iz stanja (error), kao i kod dohvata podataka.
export async function login(dispatch, credentials) {
  dispatch({ type: AUTH_ACTION.LOGIN_START });
  try {
    const { token, user } = await authService.login(credentials);
    // Token se sprema PRIJE nego što se stanje promijeni, jer ga http.js čita iz pohrane
    // pri svakom sljedećem zahtjevu.
    authStorage.write({ token, user });
    dispatch({ type: AUTH_ACTION.LOGIN_SUCCESS, token, user });
    return true;
  } catch (error) {
    dispatch({ type: AUTH_ACTION.LOGIN_FAILURE, error: toApiError(error) });
    return false;
  }
}

export function logout(dispatch) {
  authStorage.clear();
  dispatch({ type: AUTH_ACTION.LOGOUT });
}
