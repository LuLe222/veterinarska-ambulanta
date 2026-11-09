// Asinkrone radnje nad središnjim stanjem podataka.
// Svaki dohvat prolazi kroz stanje: prije zahtjeva LOAD_START (u tijeku),
// zatim LOAD_SUCCESS (uspjeh) ili LOAD_FAILURE (neuspjeh).
import { DATA_ACTION } from "./dataReducer.js";
import { patientsService } from "../services/patientsService.js";
import { ownersService } from "../services/ownersService.js";
import { speciesService } from "../services/speciesService.js";
import { appointmentsService } from "../services/appointmentsService.js";
import { toApiError } from "../services/apiError.js";

const loaders = {
  patients: () => patientsService.getAll(),
  owners: () => ownersService.getAll(),
  species: () => speciesService.getAll(),
  appointments: () => appointmentsService.getAll(),
};

// Zahtjevi koji su u tijeku, po zbirci. Ako više komponenata istodobno zatraži istu zbirku
// (npr. popis i padajući izbornik vrsta), šalje se samo jedan zahtjev.
const pending = new Map();

export function loadCollection(dispatch, name) {
  if (pending.has(name)) return pending.get(name);

  dispatch({ type: DATA_ACTION.LOAD_START, name });
  const request = loaders[name]()
    .then((items) => dispatch({ type: DATA_ACTION.LOAD_SUCCESS, name, items }))
    .catch((error) => dispatch({ type: DATA_ACTION.LOAD_FAILURE, name, error: toApiError(error) }))
    .finally(() => pending.delete(name));

  pending.set(name, request);
  return request;
}

// Poništavanje keša: označene zbirke ponovno se dohvaćaju pri sljedećem prikazu.
export const invalidate = (dispatch, ...names) => dispatch({ type: DATA_ACTION.INVALIDATE, names });
