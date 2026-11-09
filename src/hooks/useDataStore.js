// Pristup središnjem stanju podataka iz bilo koje komponente ili hooka.
import { useContext } from "react";
import { DataContext } from "../store/DataContext.jsx";

export function useDataStore() {
  const store = useContext(DataContext);
  if (!store) throw new Error("useDataStore se može upotrijebiti samo unutar <DataProvider>.");
  return store;
}
