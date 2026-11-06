// Cijeli put podataka od svih zapisa do jedne stranice tablice:
// filtriranje → pretraga → sortiranje → stranicanje.
// Svaki korak vraća novo polje, pa ulazni zapisi (iz središnjeg stanja) ostaju netaknuti.
import { filterRecords } from "./filter.js";
import { searchRecords } from "./search.js";
import { sortRecords } from "./sort.js";
import { paginate } from "./paginate.js";

export const applyTableQuery = (records, { q, sort, dir, page, perPage, filters }, { searchFields }) => {
  const filtered = filterRecords(records, filters);
  const found = searchRecords(filtered, q, searchFields);
  const sorted = sortRecords(found, sort, dir);
  return paginate(sorted, page, perPage);
};
