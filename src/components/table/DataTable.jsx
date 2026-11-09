// Vlastita tablica (bez gotovih tabličnih komponenata).
// columns: [{ key, label, render?, sortable? }] — render(row) vraća sadržaj ćelije.
// key retka je row.id, a ne indeks u polju: pri sortiranju i brisanju indeks bi se pomaknuo
// pa bi React pomiješao retke (npr. fokus ili stanje ostali bi na krivom retku).
import SortableHeader from "./SortableHeader.jsx";

const cellContent = (column, row) => (column.render ? column.render(row) : row[column.key] ?? "—");

export default function DataTable({ caption, columns, rows, sort, onSort }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) =>
              column.sortable === false ? (
                <th key={column.key} scope="col">
                  <span className="visually-hidden">{column.label}</span>
                </th>
              ) : (
                <SortableHeader
                  key={column.key}
                  label={column.label}
                  direction={sort.sort === column.key ? sort.dir : null}
                  onSort={() => onSort(column.key)}
                />
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                // data-label služi za prikaz u obliku kartica na uskim zaslonima (vidi CSS)
                <td key={column.key} data-label={column.sortable === false ? undefined : column.label}>
                  <span>{cellContent(column, row)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
