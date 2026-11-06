// Vlasnici životinja.
import { createResourceService } from "./resourceService.js";

const base = createResourceService("owners");

export const ownersService = {
  ...base,
  // GET /owners/:id/patients — životinje jednog vlasnika
  getPatients: (ownerId) => base.getChildren(ownerId, "patients", { _sort: "name" }),
};
