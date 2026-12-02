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
