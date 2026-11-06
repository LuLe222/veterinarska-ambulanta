// Spaja pacijente s nazivom vrste i imenom vlasnika u retke tablice.
// Nazivi se dodaju kao obična svojstva retka, pa se po njima može pretraživati i sortirati
// istim funkcijama kao i po ostalim stupcima.
import { indexById } from "./indexById.js";
import { formatOwnerName } from "./format.js";

export const toPatientRows = (patients, species, owners) => {
  const speciesById = indexById(species);
  const ownersById = indexById(owners);
  return patients.map((patient) => {
    const owner = ownersById[patient.ownerId];
    return {
      ...patient,
      speciesName: speciesById[patient.speciesId]?.name ?? "",
      ownerName: owner ? formatOwnerName(owner) : "",
    };
  });
};
