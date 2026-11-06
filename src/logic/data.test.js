// Testovi čistih funkcija za spajanje, oblikovanje podataka i stanja zahtjeva. Pokreću se naredbom: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { indexById } from "./indexById.js";
import { toPatientRows } from "./patientRows.js";
import { formatDate, formatWeight, formatAge, ageInMonths, toIsoDate } from "./format.js";
import { combineRequests, REQUEST_STATUS } from "./requestStatus.js";

const species = Object.freeze([{ id: 1, name: "Pas" }, { id: 2, name: "Mačka" }]);
const owners = Object.freeze([{ id: 7, firstName: "Ana", lastName: "Horvat" }]);

test("indexById gradi objekt po identifikatoru", () => {
  assert.deepEqual(indexById(species), { 1: { id: 1, name: "Pas" }, 2: { id: 2, name: "Mačka" } });
});

test("toPatientRows dodaje naziv vrste i ime vlasnika, a izvorni zapis ostaje nepromijenjen", () => {
  const patient = Object.freeze({ id: 9, name: "Rex", speciesId: 1, ownerId: 7 });
  const [row] = toPatientRows([patient], species, owners);
  assert.deepEqual(row, { ...patient, speciesName: "Pas", ownerName: "Ana Horvat" });
  assert.equal("speciesName" in patient, false);
});

test("toPatientRows za nepostojeći povezani zapis vraća prazan tekst", () => {
  const [row] = toPatientRows([{ id: 1, speciesId: 99, ownerId: 99 }], species, owners);
  assert.equal(row.speciesName, "");
  assert.equal(row.ownerName, "");
});

test("oblikovanje datuma, mase i dobi", () => {
  assert.equal(formatDate("2012-01-10"), "10. 1. 2012.");
  assert.equal(formatDate(null), "—");
  assert.equal(formatWeight(5.96), "5,96 kg");
  assert.equal(ageInMonths("2024-05-20", "2026-05-19"), 23);
  assert.equal(formatAge("2024-05-20", "2026-05-20"), "2 god.");
  assert.equal(formatAge("2026-03-01", "2026-11-06"), "8 mj.");
  assert.equal(toIsoDate(new Date(2026, 0, 5)), "2026-01-05");
});

test("combineRequests: pogreška ima prednost, zatim učitavanje, a uspjeh tek kad su uspjeli svi", () => {
  const ok = { status: REQUEST_STATUS.SUCCEEDED, error: null };
  const loading = { status: REQUEST_STATUS.LOADING, error: null };
  const failed = { status: REQUEST_STATUS.FAILED, error: { message: "x" } };
  const idle = { status: REQUEST_STATUS.IDLE, error: null };
  assert.deepEqual(combineRequests(ok, loading, failed), { status: "failed", error: { message: "x" } });
  assert.equal(combineRequests(ok, loading).status, "loading");
  assert.equal(combineRequests(ok, idle).status, "idle");
  assert.equal(combineRequests(ok, ok).status, "succeeded");
});
