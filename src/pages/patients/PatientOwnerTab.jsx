// Ugniježđena ruta /patients/:patientId/owner: vlasnik pacijenta i njegove ostale životinje.
import { useMemo } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection.js";
import { formatOwnerName } from "../../logic/format.js";
import { sortRecords } from "../../logic/sort.js";
import Card from "../../components/Card.jsx";
import DetailList from "../../components/DetailList.jsx";
import EmptyState from "../../components/feedback/EmptyState.jsx";

export default function PatientOwnerTab() {
  const { patient, owner } = useOutletContext();
  const patients = useCollection("patients");

  const otherPets = useMemo(
    () =>
      sortRecords(
        patients.items.filter(({ ownerId, id }) => ownerId === patient.ownerId && id !== patient.id),
        "name",
      ),
    [patients.items, patient.ownerId, patient.id],
  );

  if (!owner) {
    return (
      <Card title="Vlasnik">
        <EmptyState title="Vlasnik nije pronađen" />
      </Card>
    );
  }

  return (
    <div className="owner-grid">
      <Card title="Vlasnik">
        <DetailList
          items={[
            { label: "Ime i prezime", value: formatOwnerName(owner) },
            { label: "E-pošta", value: <a href={`mailto:${owner.email}`}>{owner.email}</a> },
            { label: "Telefon", value: <a href={`tel:${owner.phone.replace(/\s/g, "")}`}>{owner.phone}</a> },
          ]}
        />
      </Card>

      <Card title="Ostale životinje vlasnika">
        {otherPets.length === 0 ? (
          <EmptyState title="Vlasnik nema drugih životinja u evidenciji" />
        ) : (
          <ul className="link-list">
            {otherPets.map(({ id, name, breed }) => (
              <li key={id}>
                <Link to={`/patients/${id}`}>{name}</Link>
                {breed && <span className="muted"> · {breed}</span>}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
