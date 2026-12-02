// Početna stranica: sažetak evidencije. Svi brojevi izračunavaju se iz zbirki u središnjem stanju
// (grupiranje i zbrajanje čistim funkcijama), ništa se ne pohranjuje posebno.
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useCollection } from "../hooks/useCollection.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { combineRequests, REQUEST_STATUS } from "../logic/requestStatus.js";
import { speciesBreakdown, sumBy } from "../logic/stats.js";
import { upcomingAppointments } from "../logic/appointments.js";
import { indexById } from "../logic/indexById.js";
import { formatDate, formatPrice, toIsoDate, toIsoTime } from "../logic/format.js";
import PageHeader from "../components/PageHeader.jsx";
import Card from "../components/Card.jsx";
import StatCard from "../components/StatCard.jsx";
import RequestState from "../components/feedback/RequestState.jsx";
import EmptyState from "../components/feedback/EmptyState.jsx";

const NEXT_COUNT = 5;

export default function HomePage() {
  useDocumentTitle("Početna");
  const patients = useCollection("patients");
  const owners = useCollection("owners");
  const species = useCollection("species");
  const appointments = useCollection("appointments");
  const request = combineRequests(patients, owners, species, appointments);

  const now = new Date();
  const today = toIsoDate(now);
  const currentTime = toIsoTime(now);

  const summary = useMemo(() => {
    const upcoming = upcomingAppointments(appointments.items, { date: today, time: currentTime });
    return {
      upcomingCount: upcoming.length,
      next: upcoming.slice(0, NEXT_COUNT),
      revenue: sumBy(
        appointments.items.filter(({ status }) => status === "done"),
        ({ price }) => price ?? 0,
      ),
      breakdown: speciesBreakdown(patients.items, species.items),
      patientsById: indexById(patients.items),
    };
  }, [appointments.items, patients.items, species.items, today, currentTime]);

  const largest = summary.breakdown[0]?.count ?? 1;

  const retryFailed = () =>
    [patients, owners, species, appointments]
      .filter(({ status }) => status === REQUEST_STATUS.FAILED)
      .forEach(({ reload }) => reload());

  return (
    <>
      <PageHeader title="Pregled ambulante" description={`Stanje evidencije na dan ${formatDate(today)}`} />

      <RequestState status={request.status} error={request.error} onRetry={retryFailed} loadingLabel="Učitavanje pregleda ambulante…">
        <div className="stats-grid">
          <StatCard icon="paw" label="Pacijenata" value={patients.items.length} />
          <StatCard icon="users" label="Vlasnika" value={owners.items.length} />
          <StatCard icon="calendar" label="Zakazanih pregleda" value={summary.upcomingCount} hint="od danas nadalje" />
          <StatCard icon="euro" label="Prihod" value={formatPrice(summary.revenue)} hint="obavljeni pregledi" />
        </div>

        <div className="home-grid">
          <Card title="Pacijenti po vrsti">
            <ul className="bar-list">
              {summary.breakdown.map(({ id, name, count }) => (
                <li key={id} className="bar-list__item">
                  <div className="bar-list__label">
                    <Link to={`/patients?speciesId=${id}`}>{name}</Link>
                    <span>{count}</span>
                  </div>
                  <div className="bar-list__track" aria-hidden="true">
                    <div className="bar-list__bar" style={{ width: `${(count / largest) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Sljedeći pregledi">
            {summary.next.length === 0 ? (
              <EmptyState title="Nema zakazanih pregleda" />
            ) : (
              <ul className="upcoming-list">
                {summary.next.map(({ id, date, time, reason, patientId }) => (
                  <li key={id} className="upcoming-list__item">
                    <div className="upcoming-list__when">
                      <span>{formatDate(date)}</span>
                      <strong>{time}</strong>
                    </div>
                    <div>
                      <Link to={`/patients/${patientId}`} className="upcoming-list__patient">
                        {summary.patientsById[patientId]?.name ?? "Nepoznat pacijent"}
                      </Link>
                      <p className="muted">{reason}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </RequestState>
    </>
  );
}
