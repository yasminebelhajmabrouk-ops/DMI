import { useEffect, useState } from "react";
import { getObservations } from "../services/fhirService";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import Loader from "./Loader";

export default function ObservationsList({ patientId }) {
  const [observations, setObservations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patientId) return;
    load();
  }, [patientId]);

  async function load() {
    setLoading(true);
    try {
      const data = await getObservations(patientId);
      const entries = data.entry || [];
      const mapped = entries.map((e) => {
        const r = e.resource;
        const code = r.code?.coding?.[0]?.code || r.code?.text || "N/A";
        const type = r.code?.coding?.[0]?.display || r.code?.text || "Observation";
        const value = r.valueQuantity
          ? `${r.valueQuantity.value} ${r.valueQuantity.unit || ""}`
          : r.valueString || r.valueCodeableConcept?.text || "-";
        const date = r.effectiveDateTime || r.issued || "-";
        return { id: r.id, code, type, value, date, raw: r };
      });
      setObservations(mapped);
    } catch (err) {
      console.error(err);
      setObservations([]);
    } finally {
      setLoading(false);
    }
  }

  // simple HR data for line chart
  const hrData = observations
    .filter((o) => /heart rate|pulse|hr/i.test(o.code))
    .map((o) => ({
      date: o.date?.split("T")[0] || o.date,
      value: parseFloat((o.value + "").replace(/[^\d.]/g, "")) || null,
    }))
    .filter((d) => d.value !== null)
    .slice(0, 40)
    .reverse();

  return (
    <div className="card rounded-2xl p-4 bg-[#0f1a2b]">
      <h3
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
  Observations
</h3>

      {loading && <Loader />}

      <div className="max-h-64 overflow-auto text-sm text-[var(--muted)] scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
        <table className="w-full border-separate border-spacing-0">
          <thead className="text-[var(--muted)] text-xs sticky top-0 bg-[#0f1a2b] z-10">
            <tr>
              <th className="py-2 text-left">Code</th>
              <th className="py-2 text-left">Type</th>
              <th className="py-2 text-left">Value</th>
              <th className="py-2 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {observations.map((o) => (
              <tr key={o.id} className="border-t border-white/5">
                <td className="py-2 text-white">{o.code}</td>
                <td className="py-2 text-white">{o.type}</td>
                <td className="py-2 text-white">{o.value}</td>
                <td className="py-2 text-white">{o.date?.split("T")[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {hrData.length > 1 && (
        <div className="mt-4 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hrData}>
              <XAxis dataKey="date" stroke="#9fb8cc" />
              <YAxis stroke="#9fb8cc" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1b2738", border: "none" }}
                itemStyle={{ color: "#fff" }}
              />
              <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
