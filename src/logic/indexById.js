// Pretvara polje zapisa u objekt { id: zapis } za brzo traženje povezanog zapisa
// (npr. vrste pacijenta po speciesId) bez ponovnog prolaska kroz cijelo polje.
// reduce u svakom koraku spreadom stvara novi objekt umjesto da mijenja postojeći.
export const indexById = (records) =>
  records.reduce((index, record) => ({ ...index, [record.id]: record }), {});
