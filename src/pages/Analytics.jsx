import { useEffect, useState } from "react";
import { getPatients } from "../services/fhirService";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend
} from "recharts";

export default function Analytics() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, []);

  async function fetchPatients() {
    setLoading(true);
    try {
      const data = await getPatients({ page: 1, _count: 200 });
      const entries = data.entry || [];
      const mapped = entries.map((e) => ({
        gender: e.resource.gender || "unknown",
        birthDate: e.resource.birthDate || null,
      }));
      setPatients(mapped);
    } catch (err) {
      console.error(err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }

  const genderData = [
    { name: "Male", value: patients.filter((p) => p.gender === "male").length },
    { name: "Female", value: patients.filter((p) => p.gender === "female").length },
    { name: "Unknown", value: patients.filter((p) => p.gender === "unknown").length },
  ];
  const COLORS = ["#06b6d4", "#2563eb", "#60a5fa"];

  const getAge = (b) => (b ? new Date().getFullYear() - new Date(b).getFullYear() : null);
  const ageGroups = [
    { label: "0-10", count: 0 },
    { label: "11-20", count: 0 },
    { label: "21-40", count: 0 },
    { label: "41-60", count: 0 },
    { label: "61+", count: 0 },
  ];

  patients.forEach((p) => {
    const age = getAge(p.birthDate);
    if (age === null) return;
    if (age <= 10) ageGroups[0].count++;
    else if (age <= 20) ageGroups[1].count++;
    else if (age <= 40) ageGroups[2].count++;
    else if (age <= 60) ageGroups[3].count++;
    else ageGroups[4].count++;
  });

  // Courbe : Patients par année de naissance
  const birthYearData = [];
  const yearsMap = {};
  patients.forEach(p => {
    if (!p.birthDate) return;
    const year = new Date(p.birthDate).getFullYear();
    yearsMap[year] = (yearsMap[year] || 0) + 1;
  });
  Object.keys(yearsMap).sort().forEach(year => {
    birthYearData.push({ year, count: yearsMap[year] });
  });

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="w-full card rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-white mb-2">Patient Analytics</h2>
        <p className="text-[var(--muted)]">Overview of gender, age, and birth year distribution</p>
      </div>

      {loading ? (
        <div className="text-[var(--muted)]">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* Gender Pie */}
          <div className="card rounded-2xl p-4">
            <h3 className="text-lg font-semibold text-white mb-3">Gender Distribution</h3>
            <div style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie dataKey="value" data={genderData} outerRadius={100} label>
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Age Bar */}
          <div className="card rounded-2xl p-4">
            <h3 className="text-lg font-semibold text-white mb-3">Age Distribution</h3>
            <div style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ageGroups}>
                  <XAxis dataKey="label" stroke="#9fb8cc" />
                  <YAxis stroke="#9fb8cc" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#06b6d4" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Birth Year Line */}
          <div className="card rounded-2xl p-4 md:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-3">Patients by Birth Year</h3>
            <div style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={birthYearData}>
                  <CartesianGrid stroke="#555" strokeDasharray="3 3" />
                  <XAxis dataKey="year" stroke="#9fb8cc" />
                  <YAxis stroke="#9fb8cc" />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
