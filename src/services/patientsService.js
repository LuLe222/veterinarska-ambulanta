// Pacijenti (životinje) — glavni entitet domene.
import { createResourceService } from "./resourceService.js";

const base = createResourceService("patients");

export const patientsService = {
  ...base,
  // GET /patients/:id/appointments — pregledi jednog pacijenta
  getAppointments: (patientId) => base.getChildren(patientId, "appointments", { _sort: "-date,-time" }),
};
