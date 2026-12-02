// Ugniježđena ruta /patients/:patientId (index): pregledi jednog pacijenta.
// Pregledi su povezani entitet; dohvaćaju se kao zbirka u središnjem stanju i filtriraju po pacijentu.
import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection.js";
import { useTableControls } from "../../hooks/useTableControls.js";
import { APPOINTMENT_STATUS, appointmentsOfPatient, toAppointmentRows } from "../../logic/appointments.js";
import { formatDate, formatPrice } from "../../logic/format.js";
import Card from "../../components/Card.jsx";
import Badge from "../../components/Badge.jsx";
import DataTable from "../../components/table/DataTable.jsx";
import Pagination from "../../components/table/Pagination.jsx";
import FilterSelect from "../../components/table/FilterSelect.jsx";
import RequestState from "../../components/feedback/RequestState.jsx";
import EmptyState from "../../components/feedback/EmptyState.jsx";

const COLUMNS = [
  { key: "startsAt", label: "Datum", render: (row) => formatDate(row.date) },
  { key: "time", label: "Vrijeme" },
  { key: "reason", label: "Razlog dolaska" },
  {
    key: "statusLabel",
    label: "Status",
    render: (row) => <Badge tone={APPOINTMENT_STATUS[row.status]?.tone}>{row.statusLabel}</Badge>,
  },
  { key: "price", label: "Cijena", render: (row) => formatPrice(row.price) },
  { key: "vetNote", label: "Bilješka", render: (row) => row.vetNote || "—" },
];

const TABLE_CONFIG = Object.freeze({
  sortKeys: COLUMNS.map(({ key }) => key),
  filterKeys: ["status"],
  searchFields: [],
  defaultSort: "startsAt",
  defaultDir: "desc",
});

const STATUS_OPTIONS = Object.entries(APPOINTMENT_STATUS).map(([value, { label }]) => ({ value, label }));

export default function PatientAppointmentsTab() {
  const { patient } = useOutletContext();
  const appointments = useCollection("appointments");

  const rows = useMemo(
    () => toAppointmentRows(appointmentsOfPatient(appointments.items, patient.id)),
    [appointments.items, patient.id],
  );
  const table = useTableControls(rows, TABLE_CONFIG);
  const { query, result } = table;

  return (
    <Card title="Pregledi">
      <div className="toolbar toolbar--compact">
        <FilterSelect
          label="Status"
          value={query.filters.status}
          onChange={(value) => table.setFilter("status", value)}
          options={STATUS_OPTIONS}
          allLabel="Svi statusi"
        />
      </div>

      <RequestState
        status={appointments.status}
        error={appointments.error}
        onRetry={appointments.reload}
        isEmpty={result.total === 0}
        empty={
          <EmptyState
            title={table.isFiltered ? "Nema pregleda s tim statusom" : "Pacijent još nema pregleda"}
          />
        }
        loadingLabel="Učitavanje pregleda…"
      >
        <DataTable caption={`Pregledi pacijenta ${patient.name}`} columns={COLUMNS} rows={result.rows} sort={query} onSort={table.setSort} />
        {result.pages > 1 && (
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
        )}
      </RequestState>
    </Card>
  );
}
