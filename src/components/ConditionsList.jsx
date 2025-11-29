import React from "react";

export default function ConditionsList({ conditions }) {
  if (!conditions || conditions.length === 0) return <p>Aucune condition trouvée.</p>;

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">Conditions</h3>
      <ul className="list-disc pl-5">
        {conditions.map((c, idx) => (
          <li key={idx}>
            {c.resource.code?.text || "-"} - {c.resource.onsetDateTime || "-"} ({c.resource.clinicalStatus?.coding?.[0]?.code || "-"})
          </li>
        ))}
      </ul>
    </div>
  );
}
