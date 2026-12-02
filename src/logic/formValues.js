// Pretvorba vrijednosti iz polja obrasca. Polja u pregledniku uvijek daju TEKST,
// a API očekuje brojeve, null za prazno i tekst bez suvišnih razmaka.

// Prazno polje: nema vrijednosti ili su upisani samo razmaci.
// Poslužitelj prazan tekst isto smatra neispunjenim poljem.
export const isBlank = (value) => value === undefined || value === null || String(value).trim() === "";

export const trimmed = (value) => (isBlank(value) ? "" : String(value).trim());

// Neobavezno tekstualno polje: prazno se šalje kao null, a ne kao "".
export const textOrNull = (value) => (isBlank(value) ? null : String(value).trim());

// Tekst → broj. Prihvaća i decimalni zarez ("4,5"), kako je uobičajeno u hrvatskom.
// Prazno → null (polje nije ispunjeno), neispravan zapis → NaN (provjera javlja pogrešku).
export const parseDecimal = (value) => {
  if (isBlank(value)) return null;
  const text = String(value).trim().replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(text) ? Number(text) : NaN;
};

// Id iz padajućeg izbornika ("3" → 3). Neodabrano → null, a ne Number("") = 0.
export const idOrNull = (value) => (isBlank(value) ? null : Number(value));
