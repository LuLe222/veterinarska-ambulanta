// Jedino mjesto u aplikaciji koje poziva fetch.
// Dodaje baznu adresu i token, pretvara odgovor u JSON i svaku pogrešku u ApiError.
// Korisnik dobiva razumljivu poruku (ApiError.message), a tehnički detalji idu u konzolu.
import { networkError, errorFromResponse } from "./apiError.js";
import { authStorage } from "./authStorage.js";

// Bazna adresa čita se iz varijable okoline (.env), a ne piše se u kod:
// isti se kod tako može pokrenuti nad drugim poslužiteljem bez izmjene.
const BASE_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

if (!BASE_URL) {
  console.error("[http] Varijabla VITE_API_URL nije postavljena. Kopirajte .env.example u .env.");
}

// Istek tokena obrađuje se na jednom mjestu: svaki odgovor 401 na zahtjev poslan s tokenom
// poziva ovu funkciju. Postavlja je sloj prijave (store), koji tada odjavljuje korisnika.
let handleUnauthorized = () => {};
export const setUnauthorizedHandler = (handler) => {
  handleUnauthorized = handler;
};

// { _page: 1, q: "", speciesId: [1, 2] } -> "?_page=1&speciesId=1&speciesId=2"
// Prazne vrijednosti se izostavljaju; polje daje ponovljeni parametar ("ili" na poslužitelju).
export const toQueryString = (params = {}) => {
  const pairs = Object.entries(params)
    .flatMap(([key, value]) => (Array.isArray(value) ? value.map((v) => [key, v]) : [[key, value]]))
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => [key, String(value)]);
  const query = new URLSearchParams(pairs).toString();
  return query ? `?${query}` : "";
};

const readBody = async (response) => {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
};

async function request(method, path, { params, body } = {}) {
  const token = authStorage.token();
  const url = `${BASE_URL}${path}${toQueryString(params)}`;
  const headers = {
    Accept: "application/json",
    ...(body !== undefined && { "Content-Type": "application/json" }),
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  let response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (cause) {
    // fetch baca iznimku samo kada odgovor uopće ne stigne: poslužitelj ugašen, CORS, nema mreže.
    console.error(`[http] ${method} ${url} — poslužitelj nije dostupan.`, cause);
    throw networkError();
  }

  const data = await readBody(response);
  if (response.ok) return data;

  const error = errorFromResponse(response.status, data);
  console.error(`[http] ${method} ${url} → ${response.status}`, data);
  if (response.status === 401 && token) handleUnauthorized(error);
  throw error;
}

export const http = {
  get: (path, params) => request("GET", path, { params }),
  post: (path, body) => request("POST", path, { body }),
  put: (path, body) => request("PUT", path, { body }),
  patch: (path, body) => request("PATCH", path, { body }),
  delete: (path) => request("DELETE", path),
};
