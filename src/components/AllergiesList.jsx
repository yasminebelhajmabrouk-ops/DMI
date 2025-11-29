import React from "react";

export default function AllergiesList({ allergies }) {
  if (!allergies || allergies.length === 0) return <p>Aucune allergie trouvée.</p>;

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">Allergies</h3>
      <ul className="list-disc pl-5">
        {allergies.map((a, idx) => (
          <li key={idx}>
            {a.resource.code?.text || "-"} - {a.resource.reaction?.[0]?.manifestation?.[0]?.text || "-"}
          </li>
        ))}
      </ul>
    </div>
  );
}
