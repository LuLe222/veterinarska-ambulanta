// Pogreška API-ja: vrsta pogreške, poruka razumljiva korisniku i (za status 400) poruke uz polja obrasca.
// Ova datoteka samo pretvara HTTP odgovor u ApiError; sam poziv poslužitelja je u http.js.

export const ERROR_KIND = Object.freeze({
  NETWORK: "network", //         poslužitelj nedostupan (fetch nije dobio nikakav odgovor)
  VALIDATION: "validation", //   400 — neispravni podaci, uz objekt fields
  UNAUTHORIZED: "unauthorized", // 401 — nema tokena, neispravan ili istekao token
  FORBIDDEN: "forbidden", //     403
  NOT_FOUND: "not-found", //     404
  CONFLICT: "conflict", //       409 — npr. vlasnik s pacijentima ne može se obrisati
  SERVER: "server", //           5xx
  UNKNOWN: "unknown",
});

const FRIENDLY = {
  [ERROR_KIND.NETWORK]: "Poslužitelj nije dostupan. Provjerite je li pokrenut i pokušajte ponovno.",
  [ERROR_KIND.UNAUTHORIZED]: "Prijava je istekla ili nije valjana. Prijavite se ponovno.",
  [ERROR_KIND.FORBIDDEN]: "Nemate ovlasti za ovu radnju.",
  [ERROR_KIND.NOT_FOUND]: "Traženi zapis ne postoji.",
  [ERROR_KIND.SERVER]: "Na poslužitelju je došlo do pogreške. Pokušajte ponovno za nekoliko trenutaka.",
  [ERROR_KIND.UNKNOWN]: "Došlo je do neočekivane pogreške.",
};

export class ApiError extends Error {
  constructor(kind, message, { status = null, fields = null } = {}) {
    super(message ?? FRIENDLY[kind] ?? FRIENDLY[ERROR_KIND.UNKNOWN]);
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
    this.fields = fields;
  }
}

const kindFromStatus = (status) => {
  if (status === 400) return ERROR_KIND.VALIDATION;
  if (status === 401) return ERROR_KIND.UNAUTHORIZED;
  if (status === 403) return ERROR_KIND.FORBIDDEN;
  if (status === 404) return ERROR_KIND.NOT_FOUND;
  if (status === 409) return ERROR_KIND.CONFLICT;
  if (status >= 500) return ERROR_KIND.SERVER;
  return ERROR_KIND.UNKNOWN;
};

// Poruke poslužitelja za 4xx napisane su na hrvatskom i namijenjene korisniku pa ih prikazujemo.
// Za 5xx tijelo odgovora može sadržavati tehnički tekst, zato korisnik dobiva našu poruku.
export const networkError = () => new ApiError(ERROR_KIND.NETWORK);

export const errorFromResponse = (status, body) => {
  const kind = kindFromStatus(status);
  const useServerMessage = kind !== ERROR_KIND.SERVER && typeof body?.message === "string";
  return new ApiError(kind, useServerMessage ? body.message : undefined, {
    status,
    fields: body?.fields ?? null,
  });
};

// Pogreška koja ne dolazi s poslužitelja (npr. pogreška u našem kodu) pretvara se u ApiError,
// kako bi zaslon uvijek mogao prikazati error.message.
export const toApiError = (error) =>
  error instanceof ApiError ? error : new ApiError(ERROR_KIND.UNKNOWN, undefined);
