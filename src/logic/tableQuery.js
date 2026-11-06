// Stanje tablice (pretraga, filtri, sortiranje, stranica) čuva se u adresi stranice (?q=…&sort=…),
// pa preživljava osvježavanje i može se podijeliti poveznicom.
// Ova datoteka pretvara parametre adrese u objekt upita i obrnuto.
import { SORT_DIRECTION } from "./sort.js";
import { PAGE_SIZES } from "./paginate.js";

const DIRECTIONS = Object.values(SORT_DIRECTION);

// Nepoznate ili neispravne vrijednosti u adresi zamjenjuju se zadanima,
// tako da ručno upisana adresa ne može srušiti tablicu.
export const parseTableQuery = (params, { sortKeys, filterKeys = [], defaultSort = "", defaultDir = SORT_DIRECTION.ASC }) => {
  const sort = params.get("sort");
  const dir = params.get("dir");
  const perPage = Number(params.get("perPage"));
  return {
    q: params.get("q") ?? "",
    sort: sortKeys.includes(sort) ? sort : defaultSort,
    dir: DIRECTIONS.includes(dir) ? dir : defaultDir,
    page: Math.max(1, Math.floor(Number(params.get("page")))) || 1,
    perPage: PAGE_SIZES.includes(perPage) ? perPage : PAGE_SIZES[0],
    filters: Object.fromEntries(filterKeys.map((key) => [key, params.get(key) ?? ""])),
  };
};

const hasValue = ([, value]) => value !== undefined && value !== null && value !== "";

// Vraća NOVE parametre adrese s primijenjenim izmjenama; ulazni parametri se ne mijenjaju.
// Svaka izmjena osim promjene stranice vraća na prvu stranicu (npr. nova pretraga).
export const withTableChanges = (params, changes) => {
  // Destrukturiranjem se iz kopije izostavlja trenutna stranica; nova stranica dolazi samo iz changes.
  const { page: _currentPage, ...rest } = Object.fromEntries(params);
  const merged = { ...rest, ...changes };
  return new URLSearchParams(
    Object.entries(merged)
      .filter(hasValue)
      .filter(([key, value]) => !(key === "page" && Number(value) === 1))
      .map(([key, value]) => [key, String(value)]),
  );
};
