// Popis vlasnika: ista tablica, isti hook za pretragu/sortiranje/stranicanje kao kod pacijenata,
// samo s drugim stupcima i podacima.
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useCollection } from "../hooks/useCollection.js";
import { useTableControls } from "../hooks/useTableControls.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { combineRequests, REQUEST_STATUS } from "../logic/requestStatus.js";
import { toOwnerRows } from "../logic/ownerRows.js";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import DataTable from "../components/table/DataTable.jsx";
import Pagination from "../components/table/Pagination.jsx";
import SearchField from "../components/table/SearchField.jsx";
import RequestState from "../components/feedback/RequestState.jsx";
import EmptyState from "../components/feedback/EmptyState.jsx";

const COLUMNS = [
  { key: "fullName", label: "Ime i prezime", render: (row) => <strong>{row.fullName}</strong> },
  { key: "email", label: "E-pošta", render: (row) => <a href={`mailto:${row.email}`}>{row.email}</a> },
  { key: "phone", label: "Telefon" },
  {
    key: "patientCount",
    label: "Životinja",
    render: (row) => (row.patientCount > 0 ? <Link to={`/patients?q=${encodeURIComponent(row.fullName)}`}>{row.patientCount}</Link> : 0),
  },
];

const TABLE_CONFIG = Object.freeze({
  sortKeys: COLUMNS.map(({ key }) => key),
  filterKeys: [],
  searchFields: ["fullName", "email", "phone"],
  defaultSort: "fullName",
});

export default function OwnersPage() {
  useDocumentTitle("Vlasnici");
  const owners = useCollection("owners");
  const patients = useCollection("patients");
  const request = combineRequests(owners, patients);

  const rows = useMemo(() => toOwnerRows(owners.items, patients.items), [owners.items, patients.items]);
  const table = useTableControls(rows, TABLE_CONFIG);
  const { query, result } = table;

  const retryFailed = () =>
    [owners, patients].filter(({ status }) => status === REQUEST_STATUS.FAILED).forEach(({ reload }) => reload());

  return (
    <>
      <PageHeader title="Vlasnici" description="Vlasnici životinja i njihovi podaci za kontakt." />

      <Card>
        <div className="toolbar toolbar--single">
          <SearchField label="Pretraga" value={query.q} onChange={table.setSearch} placeholder="Ime, e-pošta ili telefon" />
        </div>

        <RequestState
          status={request.status}
          error={request.error}
          onRetry={retryFailed}
          isEmpty={result.total === 0}
          empty={
            <EmptyState title="Nema rezultata" message="Nijedan vlasnik ne odgovara pretrazi.">
              <button type="button" className="button button--secondary" onClick={table.clearFilters}>
                Očisti pretragu
              </button>
            </EmptyState>
          }
          loadingLabel="Učitavanje vlasnika…"
        >
          <DataTable caption="Vlasnici životinja" columns={COLUMNS} rows={result.rows} sort={query} onSort={table.setSort} />
          <Pagination
            page={result.page}
            pages={result.pages}
            total={result.total}
            from={result.from}
            to={result.to}
            perPage={query.perPage}
            onPageChange={table.setPage}
            onPerPageChange={table.setPerPage}
          />
        </RequestState>
      </Card>
    </>
  );
}
