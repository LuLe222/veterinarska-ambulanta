// Provjera obrasca za prijavu prije slanja zahtjeva.
// Čista funkcija: isti ulaz uvijek daje isti izlaz, pa se može testirati bez preglednika.
// Klijentska provjera ne zamjenjuje provjeru na poslužitelju; ona samo štedi nepotreban zahtjev
// i daje korisniku poruku odmah uz polje.

// Namjerno jednostavan uzorak: "nešto@nešto.nešto". Točnu provjeru radi poslužitelj.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email = "", password = "" }) {
  const errors = {};
  const trimmedEmail = email.trim();

  if (!trimmedEmail) errors.email = "Upišite e-adresu.";
  else if (!EMAIL_PATTERN.test(trimmedEmail)) errors.email = "E-adresa nije ispravnog oblika.";

  if (!password) errors.password = "Upišite lozinku.";

  return errors;
}
