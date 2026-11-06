// Filtriranje po točnoj vrijednosti svojstva, npr. { speciesId: "2", neutered: "true" }.
// Prazna vrijednost znači "svi" i taj se filtar preskače.

const isActive = ([, value]) => value !== undefined && value !== null && value !== "";

// Svaki aktivni filtar suzuje rezultat prethodnog: reduce kreće od cijelog polja
// i u svakom koraku vraća novo, filtrirano polje.
export const filterRecords = (records, filters = {}) =>
  Object.entries(filters)
    .filter(isActive)
    .reduce(
      (result, [field, value]) => result.filter((record) => String(record[field]) === String(value)),
      records,
    );
