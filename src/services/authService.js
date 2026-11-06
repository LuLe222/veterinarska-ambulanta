// Prijava i podaci o prijavljenom korisniku.
import { http } from "./http.js";

export const authService = {
  // POST /login → { token, user }
  login: ({ email, password }) => http.post("/login", { email: email.trim(), password }),
  // GET /me → prijavljeni korisnik (provjera je li spremljeni token još valjan)
  me: () => http.get("/me"),
};
