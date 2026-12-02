// Provjera obrasca za zakazivanje pregleda, po istim pravilima i s istim porukama kao poslužitelj.
// Čista funkcija: trenutak "sada" ({ date, time }) je parametar, pa su testovi ponovljivi.
// Zauzetost termina namjerno provjerava samo poslužitelj. Samo on zna stanje u trenutku spremanja,
// jer je termin u međuvremenu mogao zauzeti netko drugi. Njegova poruka prikazuje se uz polje vremena.
import { isBlank, parseDecimal, trimmed } from "./formValues.js";
import { isValidIsoDate, isValidTime } from "./validation.js";
import { OPENING_HOURS, toMinutes } from "./appointments.js";

export const APPOINTMENT_LIMITS = Object.freeze({
  reasonMin: 3,
  reasonMax: 200,
  priceMin: 0,
  priceMax: 5000,
  vetNoteMax: 500,
});

function timeError(time) {
  if (isBlank(time)) return "Unesite vrijeme pregleda.";
  if (!isValidTime(time)) return "Vrijeme mora biti u obliku HH:MM.";
  const minutes = toMinutes(time);
  if (minutes % OPENING_HOURS.slotMinutes !== 0) return "Pregledi počinju u puni sat ili u pola sata.";
  if (minutes < toMinutes(OPENING_HOURS.first) || minutes > toMinutes(OPENING_HOURS.last))
    return "Ambulanta radi od 8 do 20 sati.";
  return null;
}

export function validateAppointment(form, now) {
  const errors = {};
  const reason = trimmed(form.reason);
  const vetNote = trimmed(form.vetNote);
  const price = parseDecimal(form.price);

  if (isBlank(form.patientId)) errors.patientId = "Odaberite pacijenta.";

  if (isBlank(form.date)) errors.date = "Unesite datum pregleda.";
  else if (!isValidIsoDate(form.date)) errors.date = "Datum mora biti u obliku GGGG-MM-DD.";

  const time = timeError(form.time);
  if (time) errors.time = time;

  // Prošlost se provjerava tek kad su i datum i vrijeme ispravni, jer se uspoređuju zajedno.
  // "GGGG-MM-DDTHH:MM" se može uspoređivati kao tekst jer svi dijelovi imaju vodeće nule.
  if (!errors.date && !errors.time && `${form.date}T${form.time}` <= `${now.date}T${now.time}`)
    errors.date = "Pregled se ne može zakazati u prošlosti.";

  if (!reason) errors.reason = "Unesite razlog dolaska.";
  else if (reason.length < APPOINTMENT_LIMITS.reasonMin)
    errors.reason = `Unesite najmanje ${APPOINTMENT_LIMITS.reasonMin} znakova.`;
  else if (reason.length > APPOINTMENT_LIMITS.reasonMax)
    errors.reason = `Unesite najviše ${APPOINTMENT_LIMITS.reasonMax} znakova.`;

  // Cijena nije obavezna; provjerava se samo ako je upisana.
  if (Number.isNaN(price)) errors.price = "Vrijednost mora biti broj.";
  else if (price !== null && price < APPOINTMENT_LIMITS.priceMin) errors.price = "Cijena ne može biti negativna.";
  else if (price !== null && price > APPOINTMENT_LIMITS.priceMax)
    errors.price = `Vrijednost ne smije biti veća od ${APPOINTMENT_LIMITS.priceMax}.`;

  if (vetNote.length > APPOINTMENT_LIMITS.vetNoteMax)
    errors.vetNote = `Unesite najviše ${APPOINTMENT_LIMITS.vetNoteMax} znakova.`;

  return errors;
}
