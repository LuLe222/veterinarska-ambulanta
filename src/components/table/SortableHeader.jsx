// Zaglavlje stupca koje sortira tablicu. Gumb (a ne klik na <th>) omogućuje rad tipkovnicom,
// a aria-sort čitaču zaslona govori po kojem je stupcu tablica sortirana i u kojem smjeru.
import Icon from "../Icon.jsx";

const ARIA_SORT = { asc: "ascending", desc: "descending" };
const ICON = { asc: "sortAsc", desc: "sortDesc" };

export default function SortableHeader({ label, direction, onSort }) {
  return (
    <th scope="col" aria-sort={ARIA_SORT[direction] ?? "none"}>
      <button type="button" className={`sort-button${direction ? " is-active" : ""}`} onClick={onSort}>
        {label}
        <Icon name={ICON[direction] ?? "sortNone"} size={14} />
      </button>
    </th>
  );
}
