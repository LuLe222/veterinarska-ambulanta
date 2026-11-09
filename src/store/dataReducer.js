// Središnje stanje podataka ambulante: po jedna zbirka za pacijente, vlasnike, vrste i preglede.
// Svaka zbirka pamti zapise i tijek zahtjeva (status + pogreška).
// Reducer je čista funkcija: iz starog stanja i radnje vraća NOVO stanje, staro se ne mijenja.
import { REQUEST_STATUS } from "../logic/requestStatus.js";

export const COLLECTIONS = Object.freeze(["patients", "owners", "species", "appointments"]);

export const DATA_ACTION = Object.freeze({
  LOAD_START: "data/loadStart",
  LOAD_SUCCESS: "data/loadSuccess",
  LOAD_FAILURE: "data/loadFailure",
  INVALIDATE: "data/invalidate",
});

const emptyCollection = Object.freeze({
  items: [],
  status: REQUEST_STATUS.IDLE,
  error: null,
  invalidated: false, // keš je zastario (nakon izmjene) i treba ga ponovno dohvatiti
});

export const initialDataState = Object.freeze(
  Object.fromEntries(COLLECTIONS.map((name) => [name, emptyCollection])),
);

// Pomoćna funkcija: nova inačica jedne zbirke, ostale zbirke ostaju iste (isti objekti).
const updateCollection = (state, name, changes) => ({
  ...state,
  [name]: { ...state[name], ...changes },
});

export function dataReducer(state, action) {
  switch (action.type) {
    case DATA_ACTION.LOAD_START:
      // Postojeći zapisi ostaju dok traje ponovno učitavanje.
      return updateCollection(state, action.name, { status: REQUEST_STATUS.LOADING, error: null });
    case DATA_ACTION.LOAD_SUCCESS:
      return updateCollection(state, action.name, {
        items: action.items,
        status: REQUEST_STATUS.SUCCEEDED,
        error: null,
        invalidated: false,
      });
    case DATA_ACTION.LOAD_FAILURE:
      return updateCollection(state, action.name, { status: REQUEST_STATUS.FAILED, error: action.error });
    case DATA_ACTION.INVALIDATE:
      return action.names.reduce((next, name) => updateCollection(next, name, { invalidated: true }), state);
    default:
      return state;
  }
}
