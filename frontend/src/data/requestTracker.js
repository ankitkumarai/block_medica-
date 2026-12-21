import axios from "axios";

const STORAGE_KEY = "sanacare-all-requests";
const REQUEST_SAVED_EVENT = "sanacare-request-saved";
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";

export const REQUEST_STATUS_ORDER = [
  "PENDING",
  "APPROVED",
  "DISPATCHED",
  "DELIVERED",
];

export const DEFAULT_REQUESTS = [
  {
    id: "SC-4912",
    name: "Bignya Bhuyan",
    age: "58",
    gender: "Male",
    phone: "9437123490",
    panchayat: "Pattapur",
    postalCode: "761013",
    fullAddress:
      "Main Market Road, Pattapur Village, Block: Sanakhemundi, District: Ganjam, State: Odisha",
    caregiver: "Suresh Bhuyan (Son)",
    rationCard: "OD-GNJ-441092",
    medicines: "1. Glycomet GP1 - 60 Tablets\n2. Telma 40 - 30 Tablets",
    specialNotes: "Monthly diabetes and blood pressure refill.",
    date: "2026-06-09",
    status: "DELIVERED",
    prescriptionFileName: "prescription_bhuyan.jpg",
  },
  {
    id: "SC-8174",
    name: "Sulata Pradhan",
    age: "45",
    gender: "Female",
    phone: "7008123456",
    panchayat: "Adapada",
    postalCode: "761014",
    fullAddress:
      "Panchayat Road, Adapada Village, Block: Sanakhemundi, District: Ganjam, State: Odisha",
    caregiver: "Not provided",
    rationCard: "Not provided",
    medicines: "1. Pantocid 40mg - 30 Capsules\n2. Calpol 650mg - 20 Tablets",
    specialNotes: "Suffering from severe gastric issues. Please deliver soon.",
    date: "2026-06-10",
    status: "DISPATCHED",
    prescriptionFileName: "prescription_pradhan.jpg",
  },
  {
    id: "SC-9241",
    name: "Kalu Charan Sahu",
    age: "62",
    gender: "Male",
    phone: "9861456789",
    panchayat: "Podamari",
    postalCode: "761010",
    fullAddress:
      "Near Temple Street, Podamari Village, Block: Sanakhemundi, District: Ganjam, State: Odisha",
    caregiver: "Mamata Sahu (Wife)",
    rationCard: "OD-GNJ-882314",
    medicines: "1. Atorvas 10mg - 30 Tablets\n2. Ecosprin 75mg - 30 Tablets",
    specialNotes: "Cardiac maintenance medication.",
    date: "2026-06-11",
    status: "APPROVED",
    prescriptionFileName: "prescription_sahu.pdf",
  },
];

function mapApiRequest(doc) {
  return {
    id: doc.requestId || doc._id,
    name: doc.patientName || "Unknown Patient",
    age: doc.patientAge || "",
    gender: doc.gender || "",
    phone: doc.patientPhone || "",
    panchayat: doc.gramPanchayat || "",
    postalCode: doc.postalCode || "",
    fullAddress: doc.fullAddress || "",
    caregiver: doc.caregiver || "Not provided",
    rationCard: doc.rationCard || "Not provided",
    medicines: doc.medicinesRequired || doc.medicineName || "",
    specialNotes: doc.specialNotes || "None",
    date:
      doc.appliedDate ||
      (doc.createdAt ? doc.createdAt.slice(0, 10) : new Date().toISOString().slice(0, 10)),
    status: (doc.status || "PENDING").toUpperCase(),
    prescriptionFileName: doc.prescriptionFileName || "prescription_uploaded.jpg",
    prescriptionUrl: doc.prescriptionUrl || "",
  };
}

function persistRequests(requests) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  window.dispatchEvent(new Event(REQUEST_SAVED_EVENT));
  return requests;
}

export function getAllRequests() {
  const saved = sessionStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return DEFAULT_REQUESTS;
  }

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Fall back to default requests if session data is corrupted.
  }

  return DEFAULT_REQUESTS;
}

export function getTrackedRequests() {
  return getAllRequests();
}

export async function fetchAllRequests() {
  try {
    const { data } = await axios.get(`${API_BASE_URL}/requests/public`, {
      timeout: 5000,
    });
    const apiRequests = Array.isArray(data?.requests)
      ? data.requests.map(mapApiRequest)
      : [];

    if (apiRequests.length > 0) {
      // Keep API requests first, plus any default demo rows not yet in DB
      const apiIds = new Set(apiRequests.map((item) => item.id));
      const merged = [
        ...apiRequests,
        ...DEFAULT_REQUESTS.filter((item) => !apiIds.has(item.id)),
      ];
      return persistRequests(merged);
    }

    return getAllRequests();
  } catch {
    return getAllRequests();
  }
}

export function saveTrackedRequest(request) {
  const requests = [request, ...getAllRequests()];
  persistRequests(requests);
  return request;
}

export async function submitMedicineRequest(formPayload) {
  const requestId = formPayload.id || `SC-${Date.now().toString().slice(-6)}`;
  const localRequest = {
    ...formPayload,
    id: requestId,
  };

  try {
    const { data } = await axios.post(
      `${API_BASE_URL}/requests/public`,
      {
        requestId,
        state: formPayload.state || "Odisha",
        district: formPayload.district || "Ganjam",
        block: formPayload.block || "Sanakhemundi",
        gramPanchayat: formPayload.panchayat,
        postalCode: formPayload.postalCode,
        fullAddress: formPayload.fullAddress,
        patientName: formPayload.name,
        patientAge: formPayload.age,
        gender: formPayload.gender,
        patientPhone: formPayload.phone,
        caregiver: formPayload.caregiver,
        rationCard: formPayload.rationCard,
        medicinesRequired: formPayload.medicines,
        specialNotes: formPayload.specialNotes,
        prescriptionFileName: formPayload.prescriptionFileName,
        prescriptionUrl: formPayload.prescriptionUrl || "",
        appliedDate: formPayload.date,
        status: formPayload.status || "PENDING",
      },
      { timeout: 6000 },
    );

    const saved = data?.request ? mapApiRequest(data.request) : localRequest;
    const deduped = getAllRequests().filter((item) => item.id !== saved.id);
    persistRequests([saved, ...deduped]);
    return { request: saved, savedToDb: true };
  } catch {
    saveTrackedRequest(localRequest);
    return { request: localRequest, savedToDb: false };
  }
}

export function updateRequestStatus(id, status) {
  const requests = getAllRequests().map((item) =>
    item.id === id ? { ...item, status } : item,
  );
  persistRequests(requests);

  axios
    .patch(`${API_BASE_URL}/requests/public/${encodeURIComponent(id)}/status`, {
      status,
    })
    .catch(() => {});
}

export function cycleRequestStatus(id) {
  let updatedStatus = null;
  const requests = getAllRequests().map((item) => {
    if (item.id !== id) return item;
    const currentIndex = REQUEST_STATUS_ORDER.indexOf(
      item.status?.toUpperCase(),
    );
    const nextStatus =
      REQUEST_STATUS_ORDER[(currentIndex + 1) % REQUEST_STATUS_ORDER.length];
    updatedStatus = nextStatus;
    return { ...item, status: nextStatus };
  });
  persistRequests(requests);

  if (updatedStatus) {
    axios
      .patch(
        `${API_BASE_URL}/requests/public/${encodeURIComponent(id)}/status`,
        { status: updatedStatus },
      )
      .catch(() => {});
  }

  return updatedStatus;
}

export function deleteRequest(id) {
  const requests = getAllRequests().filter((item) => item.id !== id);
  persistRequests(requests);

  axios
    .delete(`${API_BASE_URL}/requests/public/${encodeURIComponent(id)}`)
    .catch(() => {});
}

export function subscribeToTrackedRequests(onChange) {
  window.addEventListener(REQUEST_SAVED_EVENT, onChange);
  return () => window.removeEventListener(REQUEST_SAVED_EVENT, onChange);
}
