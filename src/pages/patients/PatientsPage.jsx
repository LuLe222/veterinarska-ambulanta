// Popis pacijenata: dostupan i neprijavljenom korisniku.
// Pretraga, filtriranje, sortiranje i stranicanje rade se na klijentu, čistim funkcijama iz logic/.
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection.js";
import { useTableControls } from "../../hooks/useTableControls.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { combineRequests, REQUEST_STATUS } from "../../logic/requestStatus.js";
import { toPatientRows } from "../../logic/patientRows.js";
import { formatAge, formatDate, formatWeight, toIsoDate } from "../../logic/format.js";
import PageHeader from "../../components/PageHeader.jsx";
import Badge from "../../components/Badge.jsx";
import DataTable from "../../components/table/DataTable.jsx";
import Pagination from "../../components/table/Pagination.jsx";
import SearchField from "../../components/table/SearchField.jsx";
import FilterSelect from "../../components/table/FilterSelect.jsx";
import RequestState from "../../components/feedback/RequestState.jsx";
import EmptyState from "../../components/feedback/EmptyState.jsx";

const columns = (today) => [
  {
    key: "name",
    label: "Ime",
    render: (row) => (
      <Link to={`/patients/${row.id}`} className="row-link">
        {row.name}
      </Link>
    ),
  },
  { key: "speciesName", label: "Vrsta", render: (row) => <Badge tone="teal">{row.speciesName || "—"}</Badge> },
  { key: "breed", label: "Pasmina" },
  { key: "ownerName", label: "Vlasnik", render: (row) => row.ownerName || "—" },
  {
    key: "dateOfBirth",
    label: "Datum rođenja",
    render: ({ dateOfBirth }) => (
      <>
        {formatDate(dateOfBirth)} <span className="muted">({formatAge(dateOfBirth, today)})</span>
      </>
    ),
  },
  { key: "weightKg", label: "Masa", render: (row) => formatWeight(row.weightKg) },
  { key: "neutered", label: "Kastr./steril.", render: (row) => (row.neutered ? "Da" : "Ne") },
];

const TABLE_CONFIG = Object.freeze({
  sortKeys: columns("").map(({ key }) => key),
  filterKeys: ["speciesId", "neutered"],
  searchFields: ["name", "breed", "ownerName", "speciesName", "chipNumber"],
  defaultSort: "name",
});

const NEUTERED_OPTIONS = [
  { value: "true", label: "Da" },
  { value: "false", label: "Ne" },
];

export default function PatientsPage() {
  useDocumentTitle("Pacijenti");
  const patients = useCollection("patients");
  const species = useCollection("species");
  const owners = useCollection("owners");
  const request = combineRequests(patients, species, owners);

  // Izvedene vrijednosti: izračunavaju se iz središnjeg stanja, ne pohranjuju se.
  const rows = useMemo(
    () => toPatientRows(patients.items, species.items, owners.items),
    [patients.items, species.items, owners.items],
  );
  const speciesOptions = useMemo(
    () => species.items.map(({ id, name }) => ({ value: String(id), label: name })),
    [species.items],
  );
  const table = useTableControls(rows, TABLE_CONFIG);
  const { query, result } = table;
  const today = toIsoDate(new Date());

  const retryFailed = () =>
    [patients, species, owners]
      .filter(({ status }) => status === REQUEST_STATUS.FAILED)
      .forEach(({ reload }) => reload());

  const empty = table.isFiltered ? (
    <EmptyState title="Nema rezultata" message="Nijedan pacijent ne odgovara pretrazi ili odabranim filtrima.">
      <button type="button" className="button button--secondary" onClick={table.clearFilters}>
        Očisti pretragu i filtre
      </button>
    </EmptyState>
  ) : (
    <EmptyState title="Još nema pacijenata" message="Kada se unese prvi pacijent, pojavit će se ovdje." />
  );

  return (
    <>
      <PageHeader title="Pacijenti" description="Popis svih životinja u evidenciji ambulante." />

      <section className="card">
        <div className="toolbar">
          <SearchField
            label="Pretraga"
            value={query.q}
            onChange={table.setSearch}
            placeholder="Ime, pasmina, vlasnik ili broj čipa"
          />
          <FilterSelect
            label="Vrsta"
            value={query.filters.speciesId}
            onChange={(value) => table.setFilter("speciesId", value)}
            options={speciesOptions}
            allLabel="Sve vrste"
          />
          <FilterSelect
            label="Kastrirano / sterilizirano"
            value={query.filters.neutered}
            onChange={(value) => table.setFilter("neutered", value)}
            options={NEUTERED_OPTIONS}
          />
        </div>

        <RequestState
          status={request.status}
          error={request.error}
          onRetry={retryFailed}
          isEmpty={result.total === 0}
          empty={empty}
          loadingLabel="Učitavanje pacijenata…"
        >
          <DataTable
            caption="Pacijenti ambulante"
            columns={columns(today)}
            rows={result.rows}
            sort={query}
            onSort={table.setSort}
          />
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
      </section>
    </>
  );
}
