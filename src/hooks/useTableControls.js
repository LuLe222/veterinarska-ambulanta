// Upravljanje tablicom: pretraga, filtri, sortiranje i stranicanje.
// Stanje tablice čuva se samo u adresi stranice (jedan izvor istine), a prikazani retci
// izračunavaju se iz zapisa i upita — ne pohranjuju se nigdje.
//
// config mora biti konstanta definirana izvan komponente:
// { sortKeys, filterKeys, searchFields, defaultSort, defaultDir }
import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { parseTableQuery, withTableChanges } from "../logic/tableQuery.js";
import { applyTableQuery } from "../logic/applyTableQuery.js";
import { nextSort } from "../logic/sort.js";

export function useTableControls(records, config) {
  const [params, setParams] = useSearchParams();

  const query = useMemo(() => parseTableQuery(params, config), [params, config]);
  const result = useMemo(() => applyTableQuery(records, query, config), [records, query, config]);

  // replace: true — tipkanje u tražilicu ne stvara novi zapis u povijesti preglednika za svako slovo.
  const update = useCallback(
    (changes) => setParams((current) => withTableChanges(current, changes), { replace: true }),
    [setParams],
  );

  const isFiltered = query.q.trim() !== "" || Object.values(query.filters).some(Boolean);

  return {
    query,
    result,
    isFiltered,
    setSearch: (q) => update({ q }),
    setFilter: (key, value) => update({ [key]: value }),
    setSort: (key) => update(nextSort(query, key)),
    setPage: (page) => update({ page }),
    setPerPage: (perPage) => update({ perPage }),
    clearFilters: () =>
      update({ q: "", ...Object.fromEntries(Object.keys(query.filters).map((key) => [key, ""])) }),
  };
}
