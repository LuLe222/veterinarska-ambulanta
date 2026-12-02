// Rute aplikacije. Svi zasloni dijele zajednički raspored (AppLayout).
//   /                          početna
//   /patients                  popis pacijenata
//   /patients/:patientId       detalj pacijenta (parametrizirana ruta) — ugniježđeno: pregledi (index)
//   /patients/:patientId/owner                                          — ugniježđeno: vlasnik
//   /owners                    popis vlasnika
//   /login                     prijava
//   *                          nepostojeća adresa (404)
import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import PatientsPage from "./pages/patients/PatientsPage.jsx";
import PatientDetailPage from "./pages/patients/PatientDetailPage.jsx";
import PatientAppointmentsTab from "./pages/patients/PatientAppointmentsTab.jsx";
import PatientOwnerTab from "./pages/patients/PatientOwnerTab.jsx";
import OwnersPage from "./pages/OwnersPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="patients">
          <Route index element={<PatientsPage />} />
          <Route path=":patientId" element={<PatientDetailPage />}>
            <Route index element={<PatientAppointmentsTab />} />
            <Route path="owner" element={<PatientOwnerTab />} />
          </Route>
        </Route>
        <Route path="owners" element={<OwnersPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
