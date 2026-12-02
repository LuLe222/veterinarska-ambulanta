// Pregledi: statusi, pregledi jednog pacijenta i nadolazeći termini.

export const APPOINTMENT_STATUS = Object.freeze({
  scheduled: { label: "Zakazan", tone: "amber" },
  done: { label: "Obavljen", tone: "green" },
  cancelled: { label: "Otkazan", tone: "neutral" },
});

export const statusLabel = (status) => APPOINTMENT_STATUS[status]?.label ?? status;

export const appointmentsOfPatient = (appointments, patientId) =>
  appointments.filter((appointment) => String(appointment.patientId) === String(patientId));

// "GGGG-MM-DD" i "HH:MM" mogu se uspoređivati kao tekst jer imaju vodeće nule.
const startsAt = ({ date, time }) => `${date}T${time}`;

// Zakazani pregledi od zadanog trenutka nadalje, od najbližeg.
export const upcomingAppointments = (appointments, now, limit = Infinity) =>
  appointments
    .filter(({ status }) => status === "scheduled")
    .filter((appointment) => startsAt(appointment) >= startsAt(now))
    .sort((a, b) => startsAt(a).localeCompare(startsAt(b)))
    .slice(0, limit);

// Redak tablice pregleda: oznaka statusa i početak termina kao svojstva retka, kako bi se po njima
// moglo sortirati (sortiranje po "startsAt" poreda preglede istog dana i po vremenu).
export const toAppointmentRows = (appointments) =>
  appointments.map((appointment) => ({
    ...appointment,
    startsAt: startsAt(appointment),
    statusLabel: statusLabel(appointment.status),
  }));
