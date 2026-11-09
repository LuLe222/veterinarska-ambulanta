// Rute aplikacije. Svi zasloni dijele zajednički raspored (AppLayout).
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout.jsx";
import PatientsPage from "./pages/PatientsPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/patients" replace />} />
        <Route path="patients" element={<PatientsPage />} />
      </Route>
    </Routes>
  );
}
