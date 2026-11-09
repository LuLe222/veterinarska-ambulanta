// Pružatelj središnjeg stanja podataka: useReducer drži stanje, Context ga daje svim zaslonima.
// Odabran je useReducer + Context jer aplikacija ima mali opseg (četiri zbirke i prijava)
// pa nije potrebna dodatna biblioteka poput Redux Toolkita.
import { createContext, useMemo, useReducer } from "react";
import { dataReducer, initialDataState } from "./dataReducer.js";

export const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [state, dispatch] = useReducer(dataReducer, initialDataState);
  // useMemo: novi objekt vrijednosti nastaje samo kada se promijeni stanje,
  // pa se potrošači ne iscrtavaju ponovno bez razloga.
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
