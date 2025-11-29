import React from "react";

export default function MiniCard({ patient, observations, conditions }) {
  if (!patient) return null;

  const age = patient.birthDate ? new Date().getFullYear() - new Date(patient.birthDate).getFullYear() : "-";
  const obsCount = observations?.length || 0;
  const condCount = conditions?.length || 0;

  return (
    <div className="bg-blue-100 p-4 rounded-lg shadow mb-6 flex justify-between">
      <div>Age: {age}</div>
      <div>Observations: {obsCount}</div>
      <div>Conditions: {condCount}</div>
    </div>
  );
}
