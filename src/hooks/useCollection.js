// Daje jednu zbirku iz središnjeg stanja i brine se da bude učitana.
// Keširanje: ako je zbirka već uspješno učitana, novi zaslon je ne dohvaća ponovno.
// Poništavanje: nakon izmjene zbirka se označi kao zastarjela (invalidated) i ovaj je hook ponovno dohvaća.
import { useCallback, useEffect } from "react";
import { useDataStore } from "./useDataStore.js";
import { loadCollection } from "../store/dataActions.js";
import { REQUEST_STATUS } from "../logic/requestStatus.js";

export function useCollection(name) {
  const { state, dispatch } = useDataStore();
  const collection = state[name];
  const { status, invalidated } = collection;

  useEffect(() => {
    const neverLoaded = status === REQUEST_STATUS.IDLE;
    const stale = invalidated && status !== REQUEST_STATUS.LOADING;
    // Nakon pogreške ne pokušava se automatski ponovno (beskonačna petlja zahtjeva);
    // korisnik to radi gumbom "Pokušaj ponovno" (reload).
    if (neverLoaded || stale) loadCollection(dispatch, name);
  }, [name, status, invalidated, dispatch]);

  const reload = useCallback(() => loadCollection(dispatch, name), [dispatch, name]);

  return { ...collection, reload };
}
