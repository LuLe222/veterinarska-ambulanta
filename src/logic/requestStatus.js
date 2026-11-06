// Stanja jednog zahtjeva prema poslužitelju i spajanje više zahtjeva u jedno stanje zaslona.

export const REQUEST_STATUS = Object.freeze({
  IDLE: "idle", //           mirovanje — zahtjev još nije poslan
  LOADING: "loading", //     učitavanje
  SUCCEEDED: "succeeded", // uspjeh (prazan rezultat je uspjeh s praznim poljem, a ne pogreška)
  FAILED: "failed", //       pogreška
});

// Zaslon koji treba više zbirki (npr. pacijente, vrste i vlasnike) u pogrešci je ako je bilo koja
// u pogrešci, učitava se ako se bilo koja učitava, a uspješan je tek kada su uspjele sve.
export const combineRequests = (...requests) => {
  const failed = requests.find(({ status }) => status === REQUEST_STATUS.FAILED);
  if (failed) return { status: REQUEST_STATUS.FAILED, error: failed.error };
  if (requests.some(({ status }) => status === REQUEST_STATUS.LOADING)) {
    return { status: REQUEST_STATUS.LOADING, error: null };
  }
  if (requests.every(({ status }) => status === REQUEST_STATUS.SUCCEEDED)) {
    return { status: REQUEST_STATUS.SUCCEEDED, error: null };
  }
  return { status: REQUEST_STATUS.IDLE, error: null };
};
