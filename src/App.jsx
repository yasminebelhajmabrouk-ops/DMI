import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import PatientProfile from "./components/PatientProfile";

export default function App() {
  const [view, setView] = useState("dashboard"); // dashboard | analytics | profile
  const [selectedPatientId, setSelectedPatientId] = useState(null);

  const openProfile = (id) => {
    setSelectedPatientId(id);
    setView("profile");
  };

  const backToDashboard = () => {
    setSelectedPatientId(null);
    setView("dashboard");
  };

  return (
    <div className="min-h-screen">
      {/* Top nav */}
      <div className="w-full bg-gradient-to-r from-[#071126] to-[#07172a] py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[rgba(255,255,255,0.04)] flex items-center justify-center border border-white/5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" stroke="#9ad8e6" strokeWidth="1.2"/>
                <path d="M3 21c0-3.866 3.582-7 9-7s9 3.134 9 7" stroke="#9ad8e6" strokeWidth="1.2"/>
              </svg>
            </div>
            <h1 className="text-xl font-semibold text-white">FHIR Patient Viewer</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setView("dashboard")}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-black transition hover:brightness-95"
            >
              Dashboard
            </button>

            <button
              onClick={() => setView("analytics")}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-black transition hover:brightness-95"
            >
              Analytics
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto p-6">
        {view === "dashboard" && <Dashboard onSelectPatient={openProfile} />}
        {view === "analytics" && <Analytics />}
        {view === "profile" && selectedPatientId && <PatientProfile patientId={selectedPatientId} onBack={backToDashboard} />}
      </main>
    </div>
  );
}
