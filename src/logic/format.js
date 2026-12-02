// Oblikovanje vrijednosti za prikaz korisniku (datumi, masa, imena, dob).

const pad = (number) => String(number).padStart(2, "0");

// Date → "GGGG-MM-DD" po lokalnom vremenu (toISOString bi koristio UTC i oko ponoći dao krivi dan).
export const toIsoDate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// Date → "HH:MM" po lokalnom vremenu.
export const toIsoTime = (date) => `${pad(date.getHours())}:${pad(date.getMinutes())}`;

// "2012-01-10" → "10. 1. 2012."
export const formatDate = (isoDate) => {
  if (!isoDate) return "—";
  const [year, month, day] = isoDate.split("-");
  return `${Number(day)}. ${Number(month)}. ${year}.`;
};

export const formatWeight = (kg) =>
  kg === null || kg === undefined ? "—" : `${kg.toLocaleString("hr-HR", { maximumFractionDigits: 2 })} kg`;

export const formatPrice = (eur) =>
  eur === null || eur === undefined
    ? "—"
    : eur.toLocaleString("hr-HR", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });

export const formatOwnerName =({ firstName, lastName }) => `${firstName} ${lastName}`;

// Puni mjeseci između datuma rođenja i današnjeg datuma (oba "GGGG-MM-DD").
export const ageInMonths = (dateOfBirth, today) => {
  const [y1, m1, d1] = dateOfBirth.split("-").map(Number);
  const [y2, m2, d2] = today.split("-").map(Number);
  return Math.max(0, (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0));
};

export const formatAge = (dateOfBirth, today) => {
  if (!dateOfBirth) return "—";
  const months = ageInMonths(dateOfBirth, today);
  return months < 12 ? `${months} mj.` : `${Math.floor(months / 12)} god.`;
};
