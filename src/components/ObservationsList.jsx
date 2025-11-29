import React from "react";

export default function ObservationsList({ observations }) {
  if (!observations || observations.length === 0) return <p>Aucune observation trouvée.</p>;

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">Observations</h3>
      <table className="w-full border-collapse text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-3 border">Code</th>
            <th className="py-2 px-3 border">Type</th>
            <th className="py-2 px-3 border">Valeur</th>
            <th className="py-2 px-3 border">Date</th>
          </tr>
        </thead>
        <tbody>
          {observations.map((obs, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? "bg-gray-50" : "bg-gray-100"}>
              <td className="py-1 px-3 border">{obs.resource.code?.coding?.[0]?.code || "-"}</td>
              <td className="py-1 px-3 border">{obs.resource.code?.text || "-"}</td>
              <td className="py-1 px-3 border">{obs.resource.valueQuantity?.value || "-"}</td>
              <td className="py-1 px-3 border">{obs.resource.effectiveDateTime || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

