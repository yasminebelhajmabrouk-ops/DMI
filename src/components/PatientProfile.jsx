import React from "react";

export default function PatientProfile({ patient }) {
  if (!patient) return null;

  const { name, birthDate, gender, telecom, address, identifier } = patient;

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4">Patient Profile</h2>
      <p><strong>Nom complet:</strong> {name}</p>
      <p><strong>Date de naissance:</strong> {birthDate}</p>
      <p><strong>Sexe:</strong> {gender}</p>
      <p><strong>Téléphone:</strong> {telecom?.[0]?.value || "-"}</p>
      <p><strong>Adresse:</strong> {address?.[0]?.text || "-"}</p>
      <p><strong>Identifiant (MRN):</strong> {identifier?.[0]?.value || "-"}</p>
    </div>
  );
}


