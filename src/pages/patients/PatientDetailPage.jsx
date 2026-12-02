// Detalj pacijenta (parametrizirana ruta /patients/:patientId).
// Ovo je i roditelj ugniježđenih ruta: ispod zaglavlja <Outlet> prikazuje karticu
// "Pregledi" (/patients/5) ili "Vlasnik" (/patients/5/owner), a obje dobivaju pacijenta kroz context.
import { Link, Outlet, useParams } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { combineRequests, REQUEST_STATUS } from "../../logic/requestStatus.js";
import { findById } from "../../logic/findById.js";
import { formatAge, formatDate, formatOwnerName, formatWeight, toIsoDate } from "../../logic/format.js";
import PageHeader from "../../components/PageHeader.jsx";
import Card from "../../components/Card.jsx";
import Badge from "../../components/Badge.jsx";
import DetailList from "../../components/DetailList.jsx";
import TabNav from "../../components/TabNav.jsx";
import Icon from "../../components/Icon.jsx";
import RequestState from "../../components/feedback/RequestState.jsx";
import EmptyState from "../../components/feedback/EmptyState.jsx";

const TABS = [
  { to: ".", label: "Pregledi", end: true },
  { to: "owner", label: "Vlasnik" },
];

export default function PatientDetailPage() {
  const { patientId } = useParams();
  const patients = useCollection("patients");
  const species = useCollection("species");
  const owners = useCollection("owners");
  const request = combineRequests(patients, species, owners);

  // Izvedeno iz središnjeg stanja: pacijent se ne kopira u lokalno stanje komponente.
  const patient = findById(patients.items, patientId);
  const owner = patient ? findById(owners.items, patient.ownerId) : null;
  const speciesName = patient ? findById(species.items, patient.speciesId)?.name : null;
  useDocumentTitle(patient?.name ?? "Pacijent");

  const retryFailed = () =>
    [patients, species, owners]
      .filter(({ status }) => status === REQUEST_STATUS.FAILED)
      .forEach(({ reload }) => reload());

  const notFound = (
    <EmptyState title="Pacijent ne postoji" message={`U evidenciji nema pacijenta s oznakom ${patientId}.`}>
      <Link to="/patients" className="button button--secondary">
        Natrag na popis pacijenata
      </Link>
    </EmptyState>
  );

  return (
    <>
      <Link to="/patients" className="back-link">
        <Icon name="arrowLeft" size={16} /> Svi pacijenti
      </Link>

      <RequestState
        status={request.status}
        error={request.error}
        onRetry={retryFailed}
        isEmpty={!patient}
        empty={notFound}
        loadingLabel="Učitavanje pacijenta…"
      >
        {patient && (
          <>
            <PageHeader
              title={patient.name}
              description={[speciesName, patient.breed].filter(Boolean).join(" · ")}
            />

            <Card className="patient-summary">
              <DetailList
                items={[
                  { label: "Vrsta", value: <Badge tone="teal">{speciesName ?? "—"}</Badge> },
                  { label: "Pasmina", value: patient.breed || "—" },
                  {
                    label: "Datum rođenja",
                    value: `${formatDate(patient.dateOfBirth)} (${formatAge(patient.dateOfBirth, toIsoDate(new Date()))})`,
                  },
                  { label: "Masa", value: formatWeight(patient.weightKg) },
                  { label: "Broj čipa", value: patient.chipNumber || "—" },
                  { label: "Kastrirano / sterilizirano", value: patient.neutered ? "Da" : "Ne" },
                  { label: "Vlasnik", value: owner ? formatOwnerName(owner) : "—" },
                ]}
              />
            </Card>

            <TabNav label="Podaci o pacijentu" links={TABS} />
            <Outlet context={{ patient, owner }} />
          </>
        )}
      </RequestState>
    </>
  );
}
