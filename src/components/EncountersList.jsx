import { useEffect, useState } from "react";
import { getEncounters } from "../services/fhirService";
import Loader from "./Loader";

export default function EncountersList({ patientId }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patientId) return;
    load();
    // eslint-disable-next-line
  }, [patientId]);

  async function load() {
    setLoading(true);
    try {
      const data = await getEncounters(patientId);
      const entries = data.entry || [];
      const mapped = entries.map((e) => {
        const r = e.resource;
        return {
          id: r.id,
          type: r.type?.[0]?.coding?.[0]?.display || r.class?.display || "Encounter",
          start: r.period?.start || r.period?.end || "Unknown",
          status: r.status || "N/A",
        };
      });
      setItems(mapped);
    } catch (err) {
      console.error(err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card rounded-2xl p-4 bg-[#0f1a2b]">
      <h3 className="text-lg font-semibold text-white mb-3">Encounters</h3>
      {loading && <Loader />}

      <div className="max-h-64 overflow-auto text-sm text-[var(--muted)]">
        <table className="w-full border-separate border-spacing-0">
          <thead className="text-[var(--muted)] text-xs sticky top-0 bg-[#0f1a2b] z-10">
            <tr>
              <th className="py-2 text-left">Type</th>
              <th className="py-2 text-left">Start</th>
              <th className="py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((enc) => (
                <tr key={enc.id} className="border-t border-white/5">
                  <td className="py-2 text-white">{enc.type}</td>
                  <td className="py-2 text-white">{enc.start?.split?.("T")?.[0] || "Unknown"}</td>
                  <td className="py-2 text-white">{enc.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="py-2 text-[var(--muted)] text-center">
                  No encounters found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
