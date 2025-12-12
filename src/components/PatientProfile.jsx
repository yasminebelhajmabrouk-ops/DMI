import { useEffect, useState } from "react";
import { getPatientById, getObservations, getConditions } from "../services/fhirService";
import ObservationsList from "./ObservationsList";
import ConditionsList from "./ConditionsList";
import AllergiesList from "./AllergiesList";
import EncountersList from "./EncountersList";
import Loader from "./Loader";

export default function PatientProfile({ patientId, onBack }) {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  const [observationsCount, setObservationsCount] = useState(0);
  const [conditionsCount, setConditionsCount] = useState(0);

  useEffect(() => {
    if (!patientId) return;
    loadPatient();
    loadSummary();
  }, [patientId]);

  async function loadPatient() {
    setLoading(true);
    try {
      const p = await getPatientById(patientId);
      setPatient(p);
    } catch (err) {
      console.error(err);
      setPatient(null);
    } finally {
      setLoading(false);
    }
  }

  async function loadSummary() {
    try {
      const obsData = await getObservations(patientId);
      setObservationsCount((obsData.entry || []).length);

      const condData = await getConditions(patientId);
      setConditionsCount((condData.entry || []).length);
    } catch (err) {
      console.error(err);
      setObservationsCount(0);
      setConditionsCount(0);
    }
  }

  if (loading) return <Loader />;
  if (!patient) return <div className="text-red-400">Patient not found.</div>;

  const name = `${patient.name?.[0]?.given?.join(" ") || ""} ${patient.name?.[0]?.family || ""}`.trim();
  const birthDate = patient.birthDate || "Unknown";
  const gender = patient.gender || "Unknown";
  const telecom = patient.telecom || [];
  const address = patient.address?.[0] || null;
  const identifiers = patient.identifier || [];
  const age = patient.birthDate ? new Date().getFullYear() - new Date(patient.birthDate).getFullYear() : "N/A";

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="px-3 py-2 rounded-lg bg-white/5 text-[var(--muted)]">← Back</button>

      {/* Mini-carte résumé */}
      <div className="card rounded-2xl p-4 flex gap-6 bg-[#0a1b2a]">
        <div className="flex-1 text-white text-lg">
          <div className="text-white/70">Age</div>
          <div className="text-gray-400">{age}</div>
        </div>
        <div className="flex-1 text-white text-lg">
          <div className="text-white/70">Observations</div>
          <div className="text-gray-400">{observationsCount}</div>
        </div>
        <div className="flex-1 text-white text-lg">
          <div className="text-white/70">Pathologies</div>
          <div className="text-gray-400">{conditionsCount}</div>
        </div>
      </div>

      {/* Profil complet */}
      <div className="card rounded-2xl p-6">
        {/* Titre principal */}
        <h2
          className="
            text-2xl font-bold text-blue-400 
            text-center 
            mb-6 
            px-4 py-2 
            rounded-xl 
            bg-white/10 
            backdrop-blur-md 
            shadow-md
          "
        >
          Patient Information
        </h2>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            {/* Name */}
            <div className="text-white text-lg">Name :</div>
            <div className="text-gray-400 text-lg">{name || "Unknown"}</div>

            <div className="text-white text-lg mt-2">ID :</div>
            <div className="text-gray-400 text-lg">{patient.id}</div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <div className="text-white text-lg">Birth date :</div>
                <div className="text-gray-400 text-lg">{birthDate}</div>
              </div>
              <div>
                <div className="text-white text-lg">Age :</div>
                <div className="text-gray-400 text-lg">{age}</div>
              </div>
              <div>
                <div className="text-white text-lg">Gender :</div>
                <div className="text-gray-400 text-lg">{gender}</div>
              </div>
              <div>
                <div className="text-white text-lg">Contacts :</div>
                <div className="text-gray-400 text-lg">
                  {telecom.map(t => `${t.system}: ${t.value}`).join(", ") || "N/A"}
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-72">
            {/* Address */}
            <div className="text-white text-lg mb-2">Address :</div>
            {address ? (
              <div className="text-gray-400 text-lg">
                <div>{address.line?.join(" ")}</div>
                <div>{address.city} {address.postalCode}</div>
                <div>{address.country}</div>
              </div>
            ) : (
              <div className="text-gray-400 text-lg">No address</div>
            )}

            {/* Identifiers */}
            <div className="mt-4 text-white text-lg">Identifiers :</div>
            <ul className="text-gray-400 text-lg mt-2 space-y-1">
              {identifiers.length > 0 ? (
                identifiers.map((idn, idx) => (
                  <li key={idx}>
                    {idn.system || "system"} — {idn.value}
                  </li>
                ))
              ) : (
                <li>No identifiers</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ObservationsList patientId={patientId} />
        <div className="space-y-6">
          <ConditionsList patientId={patientId} />
          <AllergiesList patientId={patientId} />
          <EncountersList patientId={patientId} />
        </div>
      </div>
    </div>
  );
}
