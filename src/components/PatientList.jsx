import { useEffect, useState } from "react";
import { getPatients } from "../services/fhirService";
import Loader from "./Loader";

export default function PatientList({ onSelectPatient }) {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchPatients();
    // eslint-disable-next-line
  }, [page]);

  async function fetchPatients() {
    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        id: id.trim(),
        birthDate: birthDate.trim(),
        gender: gender === "all" ? "" : gender,
        page,
      };
      const data = await getPatients(payload);
      const entries = data.entry || [];
      const mapped = entries.map((e) => {
        const r = e.resource;
        return {
          id: r.id,
          name: `${r.name?.[0]?.given?.join(" ") || ""} ${r.name?.[0]?.family || ""}`.trim() || "Unknown",
          gender: r.gender || "-",
          birthDate: r.birthDate || "-",
          raw: r,
        };
      });
      setPatients(mapped);
    } catch (err) {
      console.error(err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (e) => {
    e?.preventDefault();
    setPage(1);
    fetchPatients();
  };

  return (
    <div>
      {/* FORMULAIRE DE RECHERCHE */}
      <form onSubmit={handleSearch} className="flex flex-wrap gap-3 items-center mb-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder=" search by Name"
          className="px-3 py-2 rounded-lg bg-gray-200 text-center text-white border border-white/5 outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="search by ID"
          className="px-3 py-2 rounded-lg bg-gray-200 text-center text-white border border-white/5 outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          className="px-3 py-2 rounded-lg bg-gray-200 text-center text-white border border-white/5 outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
        

        <button className="px-4 py-2 bg-[var(--accent)] text-black rounded-lg font-semibold hover:brightness-95 transition">
          Search
        </button>
      </form>

      {/* LISTE DES PATIENTS */}
      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patients.length > 0 ? (
            patients.map((p) => (
              <div key={p.id} className="card rounded-2xl p-4 cursor-pointer hover:scale-[1.01] transition" onClick={() => onSelectPatient(p.id)}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                    <p className="text-sm text-[var(--muted)] mt-1">ID: <span className="font-mono text-sm text-[var(--muted)]">{p.id}</span></p>
                  </div>
                  <div className="text-right">
                    <div className="inline-block px-3 py-1 rounded-full text-sm font-medium" style={{ background: "rgba(255,255,255,0.03)" }}>
                      <span className="text-[var(--muted)]">{p.gender}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 text-[var(--muted)]">
                  <div>Birth: <span className="text-white ml-2">{p.birthDate || "N/A"}</span></div>
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <button onClick={(e) => { e.stopPropagation(); onSelectPatient(p.id); }} className="px-3 py-1 rounded-lg text-sm bg-[var(--accent-2)] text-white">View</button>
                  <div className="text-sm text-[var(--muted)]">Details →</div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-[var(--muted)]">No patients found.</div>
          )}
        </div>
      )}

      {/* PAGINATION */}
      <div className="flex items-center justify-between mt-6">
        <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1} className="px-3 py-2 rounded-lg bg-white/5 text-[var(--muted)] disabled:opacity-50">Previous</button>
        <div className="text-[var(--muted)]">Page {page}</div>
        <button onClick={() => setPage((p) => p + 1)} className="px-3 py-2 rounded-lg bg-white/5 text-[var(--muted)]">Next</button>
      </div>
    </div>
  );
}
