// Provjera obrasca pacijenta na klijentu, po istim pravilima i s istim porukama kao poslužitelj.
// Korisnik grešku vidi odmah, bez slanja zahtjeva. Poslužitelj ionako sve provjerava još jednom,
// a samo on može provjeriti je li broj čipa jedinstven (za to treba vidjeti sve zapise).
// Čista funkcija: ulaz su vrijednosti obrasca i današnji datum, izlaz je objekt { polje: "poruka" }.
// Današnji datum je parametar, a ne new Date() unutar funkcije, kako bi testovi bili ponovljivi.
import { isBlank, parseDecimal, trimmed } from "./formValues.js";
import { isValidIsoDate } from "./validation.js";

// U Hrvatskoj svaki pas mora biti čipiran. Pas je u podacima vrsta s id-om 1.
export const DOG_SPECIES_ID = 1;

export const PATIENT_LIMITS = Object.freeze({
  nameMax: 40,
  breedMax: 60,
  weightMin: 0.01,
  weightMax: 150,
});

const CHIP_PATTERN = /^\d{15}$/;

export function validatePatient(form, today) {
  const errors = {};
  const name = trimmed(form.name);
  const breed = trimmed(form.breed);
  const chipNumber = trimmed(form.chipNumber);
  const weightKg = parseDecimal(form.weightKg);

  if (!name) errors.name = "Unesite ime životinje.";
  else if (name.length > PATIENT_LIMITS.nameMax) errors.name = `Unesite najviše ${PATIENT_LIMITS.nameMax} znakova.`;

  if (isBlank(form.speciesId)) errors.speciesId = "Odaberite vrstu.";
  if (isBlank(form.ownerId)) errors.ownerId = "Odaberite vlasnika.";

  if (breed.length > PATIENT_LIMITS.breedMax) errors.breed = `Unesite najviše ${PATIENT_LIMITS.breedMax} znakova.`;

  if (isBlank(form.dateOfBirth)) errors.dateOfBirth = "Unesite datum rođenja.";
  else if (!isValidIsoDate(form.dateOfBirth)) errors.dateOfBirth = "Datum mora biti u obliku GGGG-MM-DD.";
  // Datumi u obliku GGGG-MM-DD mogu se uspoređivati kao tekst jer imaju vodeće nule.
  else if (form.dateOfBirth > today) errors.dateOfBirth = "Datum rođenja ne može biti u budućnosti.";

  if (chipNumber && !CHIP_PATTERN.test(chipNumber)) errors.chipNumber = "Broj čipa sastoji se od 15 znamenaka.";
  else if (!chipNumber && Number(form.speciesId) === DOG_SPECIES_ID) errors.chipNumber = "Pas mora imati broj čipa.";

  if (weightKg === null) errors.weightKg = "Unesite masu.";
  else if (Number.isNaN(weightKg)) errors.weightKg = "Vrijednost mora biti broj.";
  else if (weightKg < PATIENT_LIMITS.weightMin) errors.weightKg = "Masa mora biti veća od 0.";
  else if (weightKg > PATIENT_LIMITS.weightMax) errors.weightKg = `Masa ne smije biti veća od ${PATIENT_LIMITS.weightMax} kg.`;

  return errors;
}
