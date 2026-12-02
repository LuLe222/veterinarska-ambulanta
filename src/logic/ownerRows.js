// Retci tablice vlasnika: puno ime i broj životinja svakog vlasnika.
import { countBy } from "./stats.js";
import { formatOwnerName } from "./format.js";

export const toOwnerRows = (owners, patients) => {
  const patientCounts = countBy(patients, ({ ownerId }) => ownerId);
  return owners.map((owner) => ({
    ...owner,
    fullName: formatOwnerName(owner),
    patientCount: patientCounts[owner.id] ?? 0,
  }));
};
