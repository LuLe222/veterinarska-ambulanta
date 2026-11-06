// Tekstualna pretraga zapisa. Ne razlikuje velika i mala slova ni dijakritičke znakove
// ("macka" pronalazi "Mačka").

export const normalizeText = (value) =>
  String(value ?? "")
    .toLocaleLowerCase("hr")
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();

export const matchesSearch = (record, term, fields) => {
  const needle = normalizeText(term);
  return !needle || fields.some((field) => normalizeText(record[field]).includes(needle));
};

// Vraća novo polje; ulazno polje ostaje nepromijenjeno.
export const searchRecords = (records, term, fields) =>
  records.filter((record) => matchesSearch(record, term, fields));
