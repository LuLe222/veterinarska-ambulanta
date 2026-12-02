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

// ---------- termini ----------
// Pregled traje 30 minuta i počinje u puni sat ili u pola sata. Prvi termin je u 8:00, a zadnji
// u 19:30, jer ambulanta radi do 20 sati. Isto pravilo ima i poslužitelj.
export const OPENING_HOURS = Object.freeze({ first: "08:00", last: "19:30", slotMinutes: 30 });

// "HH:MM" → broj minuta od ponoći, i obrnuto. U minutama se termini lako uspoređuju i zbrajaju.
export const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export const fromMinutes = (total) =>
  `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;

// Svi termini u danu: ["08:00", "08:30", …, "19:30"]. Iz njih se puni padajući izbornik vremena,
// pa korisnik ni ne može odabrati vrijeme izvan radnog vremena.
export const appointmentTimeSlots = ({ first, last, slotMinutes } = OPENING_HOURS) => {
  const slots = [];
  for (let t = toMinutes(first); t <= toMinutes(last); t += slotMinutes) slots.push(fromMinutes(t));
  return slots;
};
