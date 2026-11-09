// Stranicanje s izborom broja zapisa po stranici (10, 20, 50).
import { useId } from "react";
import Icon from "../Icon.jsx";
import { PAGE_SIZES } from "../../logic/paginate.js";

export default function Pagination({ page, pages, total, from, to, perPage, onPageChange, onPerPageChange }) {
  const selectId = useId();
  const isFirst = page <= 1;
  const isLast = page >= pages;

  return (
    <nav className="pagination" aria-label="Stranicanje">
      <div className="pagination__size">
        <label htmlFor={selectId}>Zapisa po stranici</label>
        <select id={selectId} value={perPage} onChange={(event) => onPerPageChange(Number(event.target.value))}>
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <p className="pagination__summary" aria-live="polite">
        {from}–{to} od {total}
      </p>

      <div className="pagination__buttons">
        <button type="button" className="icon-button" onClick={() => onPageChange(1)} disabled={isFirst} aria-label="Prva stranica">
          <Icon name="chevronsLeft" size={18} />
        </button>
        <button type="button" className="icon-button" onClick={() => onPageChange(page - 1)} disabled={isFirst} aria-label="Prethodna stranica">
          <Icon name="chevronLeft" size={18} />
        </button>
        <span className="pagination__page">
          Stranica {page} od {pages}
        </span>
        <button type="button" className="icon-button" onClick={() => onPageChange(page + 1)} disabled={isLast} aria-label="Sljedeća stranica">
          <Icon name="chevronRight" size={18} />
        </button>
        <button type="button" className="icon-button" onClick={() => onPageChange(pages)} disabled={isLast} aria-label="Zadnja stranica">
          <Icon name="chevronsRight" size={18} />
        </button>
      </div>
    </nav>
  );
}
