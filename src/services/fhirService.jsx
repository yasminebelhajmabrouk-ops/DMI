// src/services/fhirService.jsx
import axios from "axios";

const BASE_URL = "https://hapi.fhir.org/baseR4";
const DEFAULT_COUNT = 20;

export async function getPatients({ name = "", id = "", gender = "", page = 1, _count = DEFAULT_COUNT } = {}) {
  const offset = (page - 1) * _count;
  let url = `${BASE_URL}/Patient?_count=${_count}&_getpagesoffset=${offset}`;
  if (name) url += `&name=${encodeURIComponent(name)}`;
  if (id) url += `&_id=${encodeURIComponent(id)}`;
  if (gender) url += `&gender=${encodeURIComponent(gender)}`;
  const res = await axios.get(url);
  return res.data;
}

export async function getPatientById(id) {
  const res = await axios.get(`${BASE_URL}/Patient/${encodeURIComponent(id)}`);
  return res.data;
}

export async function getObservations(patientId, _count = 200) {
  const url = `${BASE_URL}/Observation?subject=Patient/${encodeURIComponent(patientId)}&_count=${_count}&_sort=-date`;
  const res = await axios.get(url);
  return res.data;
}

export async function getConditions(patientId, _count = 200) {
  const url = `${BASE_URL}/Condition?subject=Patient/${encodeURIComponent(patientId)}&_count=${_count}`;
  const res = await axios.get(url);
  return res.data;
}

export async function getAllergies(patientId, _count = 200) {
  const url = `${BASE_URL}/AllergyIntolerance?patient=${encodeURIComponent(patientId)}&_count=${_count}`;
  const res = await axios.get(url);
  return res.data;
}

export async function getEncounters(patientId, _count = 200) {
  const url = `${BASE_URL}/Encounter?patient=${encodeURIComponent(patientId)}&_count=${_count}`;
  const res = await axios.get(url);
  return res.data;
}
