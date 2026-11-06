// Tvornica servisa: svi resursi API-ja imaju iste rute (isti "ugovor"),
// pa se zajedničke operacije opisuju jednom, a pojedini servis ih samo dobije za svoj resurs.
import { http } from "./http.js";

export const createResourceService = (resource) => ({
  // GET /resurs          — svi zapisi (polje)
  getAll: (params) => http.get(`/${resource}`, params),
  // GET /resurs/:id
  getById: (id, params) => http.get(`/${resource}/${id}`, params),
  // GET /resurs/:id/dijete — zapisi povezani s roditeljem
  getChildren: (id, child, params) => http.get(`/${resource}/${id}/${child}`, params),
  // POST /resurs         — 201, izrađeni zapis
  create: (record) => http.post(`/${resource}`, record),
  // PUT /resurs/:id      — zamjena cijelog zapisa
  update: (id, record) => http.put(`/${resource}/${id}`, record),
  // PATCH /resurs/:id    — izmjena dijela zapisa
  patch: (id, changes) => http.patch(`/${resource}/${id}`, changes),
  // DELETE /resurs/:id   — 204, bez tijela
  remove: (id) => http.delete(`/${resource}/${id}`),
});
