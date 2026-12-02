// Ikone kao inline SVG (bez vanjske biblioteke). Ikona je ukrasna (aria-hidden),
// a značenje uvijek nosi tekst pored nje ili aria-label na gumbu.
const PATHS = {
  paw: "M12 13.5c-2.9 0-6 2.6-6 5.3 0 1.4 1 2.2 2.4 2.2 1.3 0 2.2-.7 3.6-.7s2.3.7 3.6.7c1.4 0 2.4-.8 2.4-2.2 0-2.7-3.1-5.3-6-5.3ZM5.5 12.5a2 2.5 0 1 0 0-.01M18.5 12.5a2 2.5 0 1 0 0-.01M9 7.5a2 2.6 0 1 0 0-.01M15 7.5a2 2.6 0 1 0 0-.01",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4.3-4.3",
  chevronLeft: "m15 6-6 6 6 6",
  chevronRight: "m9 6 6 6-6 6",
  chevronsLeft: "m11 6-6 6 6 6m7-12-6 6 6 6",
  chevronsRight: "m13 6 6 6-6 6M6 6l6 6-6 6",
  sortAsc: "m7 14 5-5 5 5",
  sortDesc: "m7 10 5 5 5-5",
  sortNone: "m8 10 4-4 4 4m-8 4 4 4 4-4",
  alert: "M12 8v5m0 3.5v.01M10.3 3.9 2.5 17.5A2 2 0 0 0 4.2 20.5h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z",
  inbox: "M3 13h5l1.5 3h5L16 13h5M5.5 5h13L21 13v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6l2.5-8Z",
  refresh: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7",
  x: "M6 6l12 12M18 6 6 18",
  users: "M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm10 9v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 4.2a3.5 3.5 0 0 1 0 6.6",
  calendar: "M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z",
  euro: "M17 6.5A7 7 0 1 0 17 17.5M4 10h9M4 14h9",
  arrowLeft: "M19 12H5m6-6-6 6 6 6",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  logout: "M9 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3m7 13 5-5-5-5m5 5H9",
  login: "M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5m5 5H3",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z",
};

export default function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
