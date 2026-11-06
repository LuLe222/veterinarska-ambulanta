// Sortiranje zapisa po jednom svojstvu, uzlazno ili silazno.

export const SORT_DIRECTION = Object.freeze({ ASC: "asc", DESC: "desc" });

// Collator za hrvatski poredak slova (č, ć, đ, š, ž) i "prirodan" poredak brojeva u tekstu.
const collator = new Intl.Collator("hr", { sensitivity: "base", numeric: true });

const isBlank = (value) => value === undefined || value === null || value === "";

export const compareValues = (a, b) => {
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (typeof a === "boolean" && typeof b === "boolean") return Number(a) - Number(b);
  return collator.compare(String(a), String(b));
};

// Array.prototype.sort mijenja polje nad kojim se pozove, zato se sortira kopija ([...records]).
// Prazne vrijednosti uvijek su na kraju, bez obzira na smjer.
export const sortRecords = (records, key, direction = SORT_DIRECTION.ASC) => {
  if (!key) return [...records];
  const factor = direction === SORT_DIRECTION.DESC ? -1 : 1;
  return [...records].sort((first, second) => {
    const a = first[key];
    const b = second[key];
    if (isBlank(a) || isBlank(b)) return Number(isBlank(a)) - Number(isBlank(b));
    return compareValues(a, b) * factor;
  });
};

// Klik na stupac koji je već sortiran mijenja smjer; klik na novi stupac sortira ga uzlazno.
export const nextSort = ({ sort, dir }, key) =>
  sort === key && dir === SORT_DIRECTION.ASC
    ? { sort: key, dir: SORT_DIRECTION.DESC }
    : { sort: key, dir: SORT_DIRECTION.ASC };
