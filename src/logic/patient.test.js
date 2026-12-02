// Testovi provjere i pretvorbe obrasca pacijenta. Pokreću se naredbom: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { validatePatient } from "./patientValidation.js";
import { EMPTY_PATIENT_FORM, toPatientForm, toPatientPayload } from "./patientForm.js";

const TODAY = "2026-12-02";

// Ispravna mačka; svaki test mijenja samo ono što provjerava.
const validCat = {
  name: "Mica",
  speciesId: "2",
  ownerId: "5",
  breed: "",
  dateOfBirth: "2020-05-14",
  chipNumber: "",
  weightKg: "4,2",
  neutered: true,
};

test("validatePatient prihvaća ispravan unos", () => {
  assert.deepEqual(validatePatient(validCat, TODAY), {});
});

test("validatePatient javlja sva obavezna polja na praznom obrascu", () => {
  assert.deepEqual(validatePatient(EMPTY_PATIENT_FORM, TODAY), {
    name: "Unesite ime životinje.",
    speciesId: "Odaberite vrstu.",
    ownerId: "Odaberite vlasnika.",
    dateOfBirth: "Unesite datum rođenja.",
    weightKg: "Unesite masu.",
  });
});

test("validatePatient: ime i pasmina imaju najveću duljinu", () => {
  const errors = validatePatient({ ...validCat, name: "a".repeat(41), breed: "b".repeat(61) }, TODAY);
  assert.equal(errors.name, "Unesite najviše 40 znakova.");
  assert.equal(errors.breed, "Unesite najviše 60 znakova.");
});

test("validatePatient: datum rođenja ne smije biti u budućnosti, a danas smije", () => {
  assert.equal(
    validatePatient({ ...validCat, dateOfBirth: "2026-12-03" }, TODAY).dateOfBirth,
    "Datum rođenja ne može biti u budućnosti.",
  );
  assert.equal(validatePatient({ ...validCat, dateOfBirth: TODAY }, TODAY).dateOfBirth, undefined);
  assert.equal(
    validatePatient({ ...validCat, dateOfBirth: "2026-02-30" }, TODAY).dateOfBirth,
    "Datum mora biti u obliku GGGG-MM-DD.",
  );
});

test("validatePatient: pas mora imati čip, a čip mora imati točno 15 znamenaka", () => {
  const dog = { ...validCat, speciesId: "1" };
  assert.equal(validatePatient(dog, TODAY).chipNumber, "Pas mora imati broj čipa.");
  assert.equal(
    validatePatient({ ...dog, chipNumber: "38509100012345" }, TODAY).chipNumber,
    "Broj čipa sastoji se od 15 znamenaka.",
  );
  assert.deepEqual(validatePatient({ ...dog, chipNumber: "385091000123456" }, TODAY), {});
  // Mački čip nije obavezan, ali ako je upisan, mora biti ispravan.
  assert.equal(
    validatePatient({ ...validCat, chipNumber: "12ab" }, TODAY).chipNumber,
    "Broj čipa sastoji se od 15 znamenaka.",
  );
});

test("validatePatient: masa mora biti broj između 0,01 i 150", () => {
  const weightError = (weightKg) => validatePatient({ ...validCat, weightKg }, TODAY).weightKg;
  assert.equal(weightError("0"), "Masa mora biti veća od 0.");
  assert.equal(weightError("150,5"), "Masa ne smije biti veća od 150 kg.");
  assert.equal(weightError("četiri"), "Vrijednost mora biti broj.");
  assert.equal(weightError("0,01"), undefined);
  assert.equal(weightError("150"), undefined);
});

test("toPatientForm i toPatientPayload pretvaraju zapis u obrazac i natrag", () => {
  const patient = {
    id: 7,
    name: "Rex",
    speciesId: 1,
    ownerId: 3,
    breed: null,
    dateOfBirth: "2019-03-01",
    chipNumber: "385091000123456",
    weightKg: 31.5,
    neutered: false,
  };
  const form = toPatientForm(patient);
  assert.equal(form.speciesId, "1");
  assert.equal(form.breed, ""); // null → "" za kontrolirano polje
  assert.equal(form.weightKg, "31.5");

  const { id, ...withoutId } = patient;
  assert.deepEqual(toPatientPayload(form), withoutId);
});

test("toPatientPayload uklanja razmake i prazna neobavezna polja šalje kao null", () => {
  const payload = toPatientPayload({ ...validCat, name: "  Mica ", breed: "   ", chipNumber: "" });
  assert.equal(payload.name, "Mica");
  assert.equal(payload.breed, null);
  assert.equal(payload.chipNumber, null);
  assert.equal(payload.weightKg, 4.2);
  assert.equal(payload.speciesId, 2);
});

test("toPatientForm bez zapisa daje novi prazan obrazac", () => {
  const form = toPatientForm(null);
  assert.deepEqual(form, EMPTY_PATIENT_FORM);
  assert.notEqual(form, EMPTY_PATIENT_FORM); // kopija, a ne zamrznuti predložak
});

test("toPatientPayload neodabranu vrstu i vlasnika šalje kao null, a ne kao 0", () => {
  const payload = toPatientPayload(EMPTY_PATIENT_FORM);
  assert.equal(payload.speciesId, null);
  assert.equal(payload.ownerId, null);
});
