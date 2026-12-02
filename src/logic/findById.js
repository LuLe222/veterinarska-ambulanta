// Traži zapis po identifikatoru. Parametar iz adrese uvijek je tekst ("5"), a id u podacima broj (5),
// zato se uspoređuju kao tekst.
export const findById = (records, id) => records.find((record) => String(record.id) === String(id)) ?? null;
