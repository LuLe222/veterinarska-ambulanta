// Vrste životinja (šifrarnik). Mijenja ih samo djelatnik, a klijent ih samo čita.
import { createResourceService } from "./resourceService.js";

const base = createResourceService("species");

export const speciesService = {
  getAll: () => base.getAll({ _sort: "name" }),
};
