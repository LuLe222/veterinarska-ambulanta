// Testovi provjere i pretvorbe obrasca za zakazivanje pregleda. Pokreću se naredbom: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateAppointment } from "./appointmentValidation.js";
import { emptyAppointmentForm, toAppointmentPayload } from "./appointmentForm.js";
import { appointmentTimeSlots } from "./appointments.js";

const NOW = { date: "2026-12-02", time: "10:15" };

const valid = {
  patientId: "12",
  date: "2026-12-03",
  time: "09:30",
  reason: "Cijepljenje",
  price: "",
  vetNote: "",
};

test("validateAppointment prihvaća ispravan unos", () => {
  assert.deepEqual(validateAppointment(valid, NOW), {});
});

test("validateAppointment javlja obavezna polja", () => {
  assert.deepEqual(validateAppointment(emptyAppointmentForm(null), NOW), {
    patientId: "Odaberite pacijenta.",
    date: "Unesite datum pregleda.",
    time: "Unesite vrijeme pregleda.",
    reason: "Unesite razlog dolaska.",
  });
});

test("validateAppointment: pregled se ne može zakazati u prošlosti", () => {
  const dateError = (date, time) => validateAppointment({ ...valid, date, time }, NOW).date;
  assert.equal(dateError("2026-12-01", "12:00"), "Pregled se ne može zakazati u prošlosti.");
  assert.equal(dateError("2026-12-02", "10:00"), "Pregled se ne može zakazati u prošlosti."); // danas, ranije
  assert.equal(dateError("2026-12-02", "10:30"), undefined); // danas, kasnije
});

test("validateAppointment: termin u puni sat ili pola sata, od 8:00 do 19:30", () => {
  const timeError = (time) => validateAppointment({ ...valid, time }, NOW).time;
  assert.equal(timeError("09:15"), "Pregledi počinju u puni sat ili u pola sata.");
  assert.equal(timeError("07:30"), "Ambulanta radi od 8 do 20 sati.");
  assert.equal(timeError("20:00"), "Ambulanta radi od 8 do 20 sati.");
  assert.equal(timeError("08:00"), undefined);
  assert.equal(timeError("19:30"), undefined);
});

test("validateAppointment: razlog od 3 do 200 znakova", () => {
  const reasonError = (reason) => validateAppointment({ ...valid, reason }, NOW).reason;
  assert.equal(reasonError("  ab "), "Unesite najmanje 3 znakova.");
  assert.equal(reasonError("a".repeat(201)), "Unesite najviše 200 znakova.");
  assert.equal(reasonError("abc"), undefined);
});

test("validateAppointment: cijena nije obavezna, ali mora biti između 0 i 5000", () => {
  const priceError = (price) => validateAppointment({ ...valid, price }, NOW).price;
  assert.equal(priceError(""), undefined);
  assert.equal(priceError("0"), undefined);
  assert.equal(priceError("-1"), "Cijena ne može biti negativna.");
  assert.equal(priceError("5000,01"), "Vrijednost ne smije biti veća od 5000.");
  assert.equal(priceError("besplatno"), "Vrijednost mora biti broj.");
});

test("appointmentTimeSlots daje 24 termina od 08:00 do 19:30", () => {
  const slots = appointmentTimeSlots();
  assert.equal(slots.length, 24);
  assert.equal(slots[0], "08:00");
  assert.equal(slots[1], "08:30");
  assert.equal(slots.at(-1), "19:30");
});

test("toAppointmentPayload pretvara tekst u brojeve, a prazna polja u null", () => {
  assert.deepEqual(toAppointmentPayload({ ...valid, reason: " Cijepljenje ", price: "45,5" }), {
    patientId: 12,
    date: "2026-12-03",
    time: "09:30",
    reason: "Cijepljenje",
    price: 45.5,
    vetNote: null,
  });
  assert.equal(toAppointmentPayload(valid).price, null);
});
