// Pretvorba između zapisa pacijenta (oblik API-ja) i vrijednosti obrasca (tekst u poljima).
// Isti obrazac služi za unos i za uređivanje: kod unosa kreće od praznih vrijednosti,
// a kod uređivanja od postojećeg zapisa (toPatientForm).
import { idOrNull, parseDecimal, textOrNull, trimmed } from "./formValues.js";

export const EMPTY_PATIENT_FORM = Object.freeze({
  name: "",
  speciesId: "",
  ownerId: "",
  breed: "",
  dateOfBirth: "",
  chipNumber: "",
  weightKg: "",
  neutered: false,
});

// Zapis → obrazac. null u zapisu postaje "", jer kontrolirano polje ne smije imati vrijednost null.
// Id-jevi postaju tekst jer <select> uvijek vraća tekst.
export const toPatientForm = (patient) =>
  patient
    ? {
        name: patient.name ?? "",
        speciesId: patient.speciesId == null ? "" : String(patient.speciesId),
        ownerId: patient.ownerId == null ? "" : String(patient.ownerId),
        breed: patient.breed ?? "",
        dateOfBirth: patient.dateOfBirth ?? "",
        chipNumber: patient.chipNumber ?? "",
        weightKg: patient.weightKg == null ? "" : String(patient.weightKg),
        neutered: Boolean(patient.neutered),
      }
    : { ...EMPTY_PATIENT_FORM };

// Obrazac → tijelo zahtjeva (POST i PUT). Šalju se sva polja, jer PUT zamjenjuje cijeli zapis.
export const toPatientPayload = (form) => ({
  name: trimmed(form.name),
  speciesId: idOrNull(form.speciesId),
  ownerId: idOrNull(form.ownerId),
  breed: textOrNull(form.breed),
  dateOfBirth: form.dateOfBirth,
  chipNumber: textOrNull(form.chipNumber),
  weightKg: parseDecimal(form.weightKg),
  neutered: Boolean(form.neutered),
});
