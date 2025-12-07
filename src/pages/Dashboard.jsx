import PatientList from "../components/PatientList";

export default function Dashboard({ onSelectPatient }) {
  return (
    <div className="flex flex-col gap-6">
      <section className="card rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-white">Search Patients</h2>
        <p className="text-sm text-[var(--muted)] mt-1">Search by name, FHIR id, or birth date</p>
      </section>

      <section>
        <PatientList onSelectPatient={onSelectPatient} />
      </section>
    </div>
  );
}
