// Zajedničke pomoćne funkcije za provjeru obrazaca na klijentu.
// Pogreške su objekt { polje: "poruka" }, istog oblika kao `fields` u odgovoru 400 poslužitelja,
// pa obrazac na isti način prikazuje pogreške s klijenta i s poslužitelja.

export const hasErrors = (errors) => Object.keys(errors).length > 0;

// Uklanja pogrešku jednog polja (npr. kad ga korisnik počne ispravljati).
// Vraća NOVI objekt; ulazni objekt se ne mijenja.
export const withoutError = (errors, name) => {
  if (!(name in errors)) return errors;
  const { [name]: _removed, ...rest } = errors;
  return rest;
};

// "GGGG-MM-DD" koji je i stvaran datum (2026-02-30 nije).
// Date bi nepostojeći dan "prelio" u sljedeći mjesec, pa se zapis više ne bi podudarao s ulazom.
// Računa se u UTC-u da vremenska zona ne pomakne dan.
export const isValidIsoDate = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

// "HH:MM" u 24-satnom zapisu.
export const isValidTime = (value) => typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
