import { useEffect, useState } from "react";
import { getConditions } from "../services/fhirService";
import Loader from "./Loader";

export default function ConditionsList({ patientId }) {
  const [conditions, setConditions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patientId) return;
    load();
    // eslint-disable-next-line
  }, [patientId]);

  async function load() {
    setLoading(true);
    try {
      const data = await getConditions(patientId);
      const entries = data.entry || [];
      const mapped = entries.map((e) => {
        const r = e.resource;
        return {
          id: r.id,
          name: r.code?.text || r.code?.coding?.[0]?.display || "Condition",
          onset: r.onsetDateTime || r.recordedDate || "Unknown",
          clinicalStatus: r.clinicalStatus?.coding?.[0]?.code || r.clinicalStatus?.text || r.verificationStatus?.text || "unknown",
        };
      });
      setConditions(mapped);
    } catch (err) {
      console.error(err);
      setConditions([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card rounded-2xl p-4 bg-[#0f1a2b]">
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
  Condition
</h2>

      {loading && <Loader />}
      
      <div className="max-h-64 overflow-auto text-sm text-[var(--muted)]">
        <table className="w-full border-separate border-spacing-0">
          <thead className="text-[var(--muted)] text-xs sticky top-0 bg-[#0f1a2b] z-10">
            <tr>
              <th className="py-2 text-left">Condition</th>
              <th className="py-2 text-left">Onset</th>
              <th className="py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {conditions.length > 0 ? (
              conditions.map((c) => (
                <tr key={c.id} className="border-t border-white/5">
                  <td className="py-2 text-white">{c.name}</td>
                  <td className="py-2 text-white">{c.onset?.split?.("T")?.[0] || "Unknown"}</td>
                  <td className="py-2 text-white">{c.clinicalStatus}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="py-2 text-[var(--muted)] text-center">
                  No conditions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
