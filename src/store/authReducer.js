// Središnje stanje prijave: tko je prijavljen (user, token) i tijek zahtjeva za prijavu (status + pogreška).
// Drugi je dio središnjeg stanja, uz podatke (dataReducer); svaki ima svoj reducer i svoj Context.
// Reducer je čista funkcija: iz starog stanja i radnje vraća NOVO stanje.
import { REQUEST_STATUS } from "../logic/requestStatus.js";

export const AUTH_ACTION = Object.freeze({
  LOGIN_START: "auth/loginStart",
  LOGIN_SUCCESS: "auth/loginSuccess",
  LOGIN_FAILURE: "auth/loginFailure",
  LOGOUT: "auth/logout",
});

// Početno stanje gradi se iz spremljene prijave (localStorage), pa prijava preživi osvježavanje stranice.
export const createInitialAuthState = (session) => ({
  user: session?.user ?? null,
  token: session?.token ?? null,
  status: REQUEST_STATUS.IDLE,
  error: null,
});

export function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTION.LOGIN_START:
      return { ...state, status: REQUEST_STATUS.LOADING, error: null };
    case AUTH_ACTION.LOGIN_SUCCESS:
      return { user: action.user, token: action.token, status: REQUEST_STATUS.SUCCEEDED, error: null };
    case AUTH_ACTION.LOGIN_FAILURE:
      return { ...state, status: REQUEST_STATUS.FAILED, error: action.error };
    case AUTH_ACTION.LOGOUT:
      return createInitialAuthState(null);
    default:
      return state;
  }
}
