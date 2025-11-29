import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function PatientDetail() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    async function fetchPatient() {
      try {
        const res = await axios.get(`https://hapi.fhir.org/baseR4/Patient/${id}`);
        setPatient(res.data);
      } catch (err) {
        console.error("Erreur lors du chargement du patient :", err);
      }
    }
    fetchPatient();
  }, [id]);

  if (!patient) {
    return <div className="text-center mt-10 text-gray-600">Chargement...</div>;
  }

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white shadow-md rounded-lg mt-10">
      <h1 className="text-3xl font-bold text-blue-800 mb-6 text-center">
        Détails du patient
      </h1>

      <div className="space-y-3 text-lg">
        <p><strong>ID :</strong> {patient.id}</p>
        <p><strong>Nom :</strong> {patient.name?.[0]?.given?.join(" ")} {patient.name?.[0]?.family}</p>
        <p><strong>Genre :</strong> {patient.gender}</p>
        <p><strong>Date de naissance :</strong> {patient.birthDate}</p>
        <p><strong>Téléphone :</strong> {patient.telecom?.map(t => t.value).join(", ")}</p>
        <p><strong>Adresse :</strong> {patient.address?.[0]?.line?.join(", ")}, {patient.address?.[0]?.city}</p>
      </div>

      <div className="text-center mt-6">
        <Link
          to="/"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          ⬅ Retour à la liste
        </Link>
      </div>
    </div>
  );
}
