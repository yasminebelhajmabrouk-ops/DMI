import React from "react";

export default function EncountersList({ encounters }) {
  if (!encounters || encounters.length === 0) return <p>Aucune rencontre trouvée.</p>;

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">Encounters</h3>
      <ul className="list-disc pl-5">
        {encounters.map((enc, idx) => (
          <li key={idx}>
            {enc.resource.type?.[0]?.text || "-"} - {enc.resource.period?.start || "-"}
          </li>
        ))}
      </ul>
    </div>
  );
}
