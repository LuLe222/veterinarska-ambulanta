// Grupiranje i izračuni nad poljem zapisa (za početnu stranicu i popis vlasnika).

// Broj zapisa po ključu: countBy(patients, (p) => p.speciesId) → { 1: 12, 2: 9, … }
// reduce u svakom koraku spreadom vraća novi objekt.
export const countBy = (records, keyOf) =>
  records.reduce((counts, record) => {
    const key = keyOf(record);
    return { ...counts, [key]: (counts[key] ?? 0) + 1 };
  }, {});

// Zbroj vrijednosti: sumBy(appointments, (a) => a.price ?? 0)
export const sumBy = (records, valueOf) => records.reduce((total, record) => total + valueOf(record), 0);

// Pacijenti po vrsti, od najbrojnije: [{ id, name, count }]
export const speciesBreakdown = (patients, species) => {
  const counts = countBy(patients, ({ speciesId }) => speciesId);
  return species
    .map(({ id, name }) => ({ id, name, count: counts[id] ?? 0 }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count); // map je već stvorio novo polje, pa sort ne dira ulaz
};
