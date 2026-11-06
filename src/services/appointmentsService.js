// Pregledi (termini) pacijenata.
import { createResourceService } from "./resourceService.js";

const base = createResourceService("appointments");

export const appointmentsService = {
  ...base,
  // PATCH šalje samo promijenjeno polje; poslužitelj provjerava dopušten prijelaz statusa
  // (scheduled → done ili cancelled).
  changeStatus: (id, status) => base.patch(id, { status }),
};
