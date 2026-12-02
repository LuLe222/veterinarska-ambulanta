// Testovi provjere obrazaca. Pokreću se naredbom: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { hasErrors, withoutError } from "./validation.js";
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
