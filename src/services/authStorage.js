// Trajna pohrana prijave (token i podaci o korisniku) u localStorage,
// kako bi prijava preživjela osvježavanje stranice.
// localStorage može baciti iznimku (privatni način rada, blokirani kolačići), zato je svaki pristup u try/catch.

const KEY = "vet-ambulanta.auth";

export const authStorage = {
  read() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn("[authStorage] čitanje nije uspjelo:", error);
      return null;
    }
  },

  write(session) {
    try {
      localStorage.setItem(KEY, JSON.stringify(session));
    } catch (error) {
      console.warn("[authStorage] spremanje nije uspjelo:", error);
    }
  },

  clear() {
    try {
      localStorage.removeItem(KEY);
    } catch (error) {
      console.warn("[authStorage] brisanje nije uspjelo:", error);
    }
  },

  token() {
    return this.read()?.token ?? null;
  },
};
