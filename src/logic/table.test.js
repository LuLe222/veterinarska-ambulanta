// Testovi čistih funkcija tablice. Pokreću se naredbom: npm test
// Ne trebaju React ni preglednik — upravo to pokazuje da je logika odvojena od komponenata.
import { test } from "node:test";
import assert from "node:assert/strict";
import { searchRecords, normalizeText } from "./search.js";
import { filterRecords } from "./filter.js";
import { sortRecords, nextSort } from "./sort.js";
import { paginate } from "./paginate.js";
import { applyTableQuery } from "./applyTableQuery.js";
import { parseTableQuery, withTableChanges } from "./tableQuery.js";

// Object.freeze: svaki pokušaj izmjene ulaznog polja ili zapisa bacio bi iznimku u strogom načinu.
const deepFreeze = (records) => Object.freeze(records.map((record) => Object.freeze({ ...record })));

const animals = deepFreeze([
  { id: 1, name: "Mia", speciesId: 2, weightKg: 5.96, breed: "Europska kratkodlaka", neutered: true },
  { id: 2, name: "Max", speciesId: 1, weightKg: 16.92, breed: "Hrvatski ovčar", neutered: false },
  { id: 3, name: "Šapica", speciesId: 3, weightKg: 1.91, breed: null, neutered: false },
  { id: 4, name: "Čupko", speciesId: 1, weightKg: 30, breed: "Labrador", neutered: true },
  { id: 5, name: "Zara", speciesId: 2, weightKg: 4.2, breed: "Perzijska", neutered: false },
]);

test("normalizeText uklanja dijakritičke znakove i velika slova", () => {
  assert.equal(normalizeText("  ŠAPICA Čupko Đuro "), "sapica cupko duro");
});

test("searchRecords traži po zadanim poljima bez obzira na dijakritiku", () => {
  assert.deepEqual(searchRecords(animals, "sap", ["name"]).map((a) => a.id), [3]);
  assert.deepEqual(searchRecords(animals, "OVCAR", ["name", "breed"]).map((a) => a.id), [2]);
  assert.equal(searchRecords(animals, "  ", ["name"]).length, animals.length);
});

test("filterRecords primjenjuje samo aktivne filtre", () => {
  assert.deepEqual(filterRecords(animals, { speciesId: "1" }).map((a) => a.id), [2, 4]);
  assert.deepEqual(filterRecords(animals, { speciesId: "1", neutered: "true" }).map((a) => a.id), [4]);
  assert.equal(filterRecords(animals, { speciesId: "" }).length, 5);
});

test("sortRecords sortira kopiju u oba smjera, hrvatskim poretkom slova", () => {
  const asc = sortRecords(animals, "name", "asc").map((a) => a.name);
  assert.deepEqual(asc, ["Čupko", "Max", "Mia", "Šapica", "Zara"]);
  const desc = sortRecords(animals, "weightKg", "desc").map((a) => a.id);
  assert.deepEqual(desc, [4, 2, 1, 5, 3]);
  assert.deepEqual(animals.map((a) => a.id), [1, 2, 3, 4, 5], "ulazno polje nije promijenjeno");
});

test("sortRecords prazne vrijednosti stavlja na kraj u oba smjera", () => {
  assert.equal(sortRecords(animals, "breed", "asc").at(-1).id, 3);
  assert.equal(sortRecords(animals, "breed", "desc").at(-1).id, 3);
});

test("nextSort mijenja smjer na istom stupcu, a novi stupac kreće uzlazno", () => {
  assert.deepEqual(nextSort({ sort: "name", dir: "asc" }, "name"), { sort: "name", dir: "desc" });
  assert.deepEqual(nextSort({ sort: "name", dir: "desc" }, "name"), { sort: "name", dir: "asc" });
  assert.deepEqual(nextSort({ sort: "name", dir: "desc" }, "weightKg"), { sort: "weightKg", dir: "asc" });
});

test("paginate vraća traženu stranicu i podatke za prikaz", () => {
  const result = paginate(animals, 2, 2);
  assert.deepEqual(result.rows.map((a) => a.id), [3, 4]);
  assert.deepEqual({ ...result, rows: undefined }, { rows: undefined, page: 2, pages: 3, total: 5, from: 3, to: 4 });
});

test("paginate stranicu izvan raspona svodi na zadnju, a prazno polje na jednu praznu stranicu", () => {
  assert.equal(paginate(animals, 99, 2).page, 3);
  assert.deepEqual(paginate([], 1, 10), { rows: [], page: 1, pages: 1, total: 0, from: 0, to: 0 });
});

test("applyTableQuery povezuje filtar, pretragu, sortiranje i stranicanje", () => {
  const query = { q: "a", sort: "weightKg", dir: "desc", page: 1, perPage: 10, filters: { speciesId: "2" } };
  const result = applyTableQuery(animals, query, { searchFields: ["name"] });
  assert.deepEqual(result.rows.map((a) => a.name), ["Mia", "Zara"]);
});

test("parseTableQuery neispravne vrijednosti iz adrese zamjenjuje zadanima", () => {
  const params = new URLSearchParams("q=max&sort=hack&dir=sideways&page=-4&perPage=1000&speciesId=2");
  assert.deepEqual(parseTableQuery(params, { sortKeys: ["name"], filterKeys: ["speciesId"], defaultSort: "name" }), {
    q: "max",
    sort: "name",
    dir: "asc",
    page: 1,
    perPage: 10,
    filters: { speciesId: "2" },
  });
});

test("withTableChanges vraća nove parametre i nova pretraga vraća na prvu stranicu", () => {
  const params = new URLSearchParams("q=ma&page=3");
  assert.equal(withTableChanges(params, { q: "mia" }).toString(), "q=mia");
  assert.equal(withTableChanges(params, { page: 2 }).toString(), "q=ma&page=2");
  assert.equal(withTableChanges(params, { q: "" }).toString(), "");
  assert.equal(params.toString(), "q=ma&page=3", "ulazni parametri nisu promijenjeni");
});
