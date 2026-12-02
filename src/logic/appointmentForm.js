// Pretvorba vrijednosti obrasca za zakazivanje pregleda u tijelo zahtjeva (POST /appointments).
import { idOrNull, parseDecimal, textOrNull, trimmed } from "./formValues.js";

// Pregled se zakazuje s detalja pacijenta, pa je pacijent unaprijed odabran.
export const emptyAppointmentForm = (patientId) => ({
  patientId: patientId == null ? "" : String(patientId),
  date: "",
  time: "",
  reason: "",
  price: "",
  vetNote: "",
});

// Status se ne šalje: novi pregled je uvijek "zakazan", a to postavlja poslužitelj.
export const toAppointmentPayload = (form) => ({
  patientId: idOrNull(form.patientId),
  date: form.date,
  time: form.time,
  reason: trimmed(form.reason),
  price: parseDecimal(form.price),
  vetNote: textOrNull(form.vetNote),
});
