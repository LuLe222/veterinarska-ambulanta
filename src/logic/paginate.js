// Stranicanje: iz cijelog (već filtriranog i sortiranog) polja izdvaja jednu stranicu.

export const PAGE_SIZES = Object.freeze([10, 20, 50]);

export const paginate = (records, page, perPage) => {
  const total = records.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(Math.max(1, page), pages); // stranica izvan raspona svodi se na najbližu postojeću
  const start = (current - 1) * perPage;
  return {
    rows: records.slice(start, start + perPage), // slice vraća novo polje
    page: current,
    pages,
    total,
    from: total === 0 ? 0 : start + 1,
    to: Math.min(start + perPage, total),
  };
};
