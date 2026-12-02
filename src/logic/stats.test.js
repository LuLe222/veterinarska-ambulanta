// Testovi grupiranja, izračuna i obrade pregleda. Pokreću se naredbom: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { countBy, sumBy, speciesBreakdown } from "./stats.js";
import { appointmentsOfPatient, upcomingAppointments, toAppointmentRows } from "./appointments.js";
import { toOwnerRows } from "./ownerRows.js";
import { findById } from "./findById.js";
import { formatPrice } from "./format.js";

const patients = Object.freeze([
  { id: 1, speciesId: 2, ownerId: 7 },
  { id: 2, speciesId: 1, ownerId: 7 },
  { id: 3, speciesId: 2, ownerId: 8 },
]);
const appointments = Object.freeze([
  { id: 1, patientId: 1, date: "2026-11-09", time: "09:00", status: "scheduled", price: null },
  { id: 2, patientId: 1, date: "2026-11-09", time: "14:30", status: "scheduled", price: null },
  { id: 3, patientId: 2, date: "2026-11-12", time: "08:00", status: "scheduled", price: null },
  { id: 4, patientId: 2, date: "2026-11-01", time: "10:00", status: "done", price: 40 },
  { id: 5, patientId: 3, date: "2026-11-20", time: "10:00", status: "cancelled", price: 25.5 },
]);

test("countBy grupira zapise po ključu", () => {
  assert.deepEqual(countBy(patients, (p) => p.speciesId), { 1: 1, 2: 2 });
});

test("sumBy zbraja vrijednosti, a prazne računa kao 0", () => {
  assert.equal(sumBy(appointments, (a) => a.price ?? 0), 65.5);
  assert.equal(sumBy([], (a) => a.price), 0);
});

test("speciesBreakdown vraća vrste s pacijentima, od najbrojnije", () => {
  const species = [{ id: 1, name: "Pas" }, { id: 2, name: "Mačka" }, { id: 3, name: "Kunić" }];
  assert.deepEqual(speciesBreakdown(patients, species), [
    { id: 2, name: "Mačka", count: 2 },
    { id: 1, name: "Pas", count: 1 },
  ]);
});

test("upcomingAppointments vraća zakazane preglede od trenutka nadalje, od najbližeg", () => {
  const now = { date: "2026-11-09", time: "10:00" };
  assert.deepEqual(upcomingAppointments(appointments, now).map((a) => a.id), [2, 3]);
  assert.deepEqual(upcomingAppointments(appointments, now, 1).map((a) => a.id), [2]);
  assert.deepEqual(appointments.map((a) => a.id), [1, 2, 3, 4, 5], "ulazno polje nije promijenjeno");
});

test("appointmentsOfPatient i toAppointmentRows", () => {
  const rows = toAppointmentRows(appointmentsOfPatient(appointments, "2"));
  assert.deepEqual(rows.map((r) => [r.id, r.statusLabel]), [[3, "Zakazan"], [4, "Obavljen"]]);
});

test("toOwnerRows dodaje puno ime i broj životinja", () => {
  const owners = [{ id: 7, firstName: "Ana", lastName: "Horvat" }, { id: 9, firstName: "Ivo", lastName: "Ban" }];
  assert.deepEqual(
    toOwnerRows(owners, patients).map(({ fullName, patientCount }) => [fullName, patientCount]),
    [["Ana Horvat", 2], ["Ivo Ban", 0]],
  );
});

test("findById uspoređuje id iz adrese (tekst) s id-jem zapisa (broj)", () => {
  assert.equal(findById(patients, "3").ownerId, 8);
  assert.equal(findById(patients, "99"), null);
});

test("formatPrice", () => {
  assert.equal(formatPrice(null), "—");
  assert.match(formatPrice(25.5), /^25,50\s€$/);
});
