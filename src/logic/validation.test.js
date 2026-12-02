// Testovi zajedničkih pomoćnih funkcija za obrasce i provjere prijave. Pokreću se naredbom: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { hasErrors, isValidIsoDate, isValidTime, withoutError } from "./validation.js";
import { isBlank, parseDecimal, textOrNull } from "./formValues.js";
import { validateLogin } from "./loginValidation.js";

test("validateLogin prihvaća ispravnu e-adresu i lozinku", () => {
  assert.deepEqual(validateLogin({ email: "  test@vet-ambulanta.hr ", password: "lozinka123" }), {});
});

test("validateLogin javlja prazna polja", () => {
  assert.deepEqual(validateLogin({ email: "   ", password: "" }), {
    email: "Upišite e-adresu.",
    password: "Upišite lozinku.",
  });
});

test("validateLogin javlja neispravan oblik e-adrese", () => {
  assert.equal(validateLogin({ email: "test@ambulanta", password: "x" }).email, "E-adresa nije ispravnog oblika.");
});

test("hasErrors razlikuje prazan i neprazan objekt pogrešaka", () => {
  assert.equal(hasErrors({}), false);
  assert.equal(hasErrors({ email: "x" }), true);
});

test("withoutError uklanja jedno polje i ne mijenja ulazni objekt", () => {
  const errors = Object.freeze({ email: "a", password: "b" });
  assert.deepEqual(withoutError(errors, "email"), { password: "b" });
  assert.equal(withoutError(errors, "name"), errors); // nema promjene → isti objekt
});

test("isValidIsoDate prihvaća samo stvarne datume u obliku GGGG-MM-DD", () => {
  assert.equal(isValidIsoDate("2024-02-29"), true); // prijestupna godina
  assert.equal(isValidIsoDate("2026-02-29"), false);
  assert.equal(isValidIsoDate("2026-13-01"), false);
  assert.equal(isValidIsoDate("2.12.2026."), false);
  assert.equal(isValidIsoDate(""), false);
});

test("isValidTime prihvaća HH:MM u 24-satnom zapisu", () => {
  assert.equal(isValidTime("08:30"), true);
  assert.equal(isValidTime("23:59"), true);
  assert.equal(isValidTime("24:00"), false);
  assert.equal(isValidTime("8:30"), false);
});

test("parseDecimal pretvara tekst u broj i prihvaća decimalni zarez", () => {
  assert.equal(parseDecimal("4,5"), 4.5);
  assert.equal(parseDecimal(" 12.25 "), 12.25);
  assert.equal(parseDecimal("   "), null);
  assert.ok(Number.isNaN(parseDecimal("4 kg")));
});

test("isBlank i textOrNull prazan tekst i razmake smatraju neispunjenim poljem", () => {
  assert.equal(isBlank("  "), true);
  assert.equal(isBlank(0), false);
  assert.equal(textOrNull("   "), null);
  assert.equal(textOrNull("  labrador "), "labrador");
});
