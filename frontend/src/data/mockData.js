export const dashboardStats = {
  totalDonors: 1840,
  totalPatients: 1265,
  totalDonations: 4230,
  verifiedBatches: 3150,
  availableStock: 28458,
  pendingRequests: 41,
  approvedRequests: 187,
  totalDistributed: 15890,
};

export const donationTrend = [
  { month: "Jan", donations: 320, distributed: 210 },
  { month: "Feb", donations: 390, distributed: 250 },
  { month: "Mar", donations: 410, distributed: 290 },
  { month: "Apr", donations: 540, distributed: 360 },
  { month: "May", donations: 610, distributed: 420 },
  { month: "Jun", donations: 700, distributed: 470 },
  { month: "Jul", donations: 760, distributed: 520 },
];

export const recentDonations = [
  {
    donor: "Sukanta Mohanty",
    medicine: "Paracetamol 650",
    quantity: 120,
    status: "Verified",
    date: "2026-11-12",
  },
  {
    donor: "Anita Behera",
    medicine: "Cough Syrup",
    quantity: 48,
    status: "Pending",
    date: "2026-11-11",
  },
  {
    donor: "Rakesh Sahu",
    medicine: "Antibiotic Tablets",
    quantity: 90,
    status: "Rejected",
    date: "2026-11-08",
  },
  {
    donor: "Nimisha Panda",
    medicine: "Vitamin C",
    quantity: 200,
    status: "Verified",
    date: "2026-11-07",
  },
];

export const recentRequests = [
  {
    patient: "Madhusmita Das",
    medicine: "Insulin",
    qty: 15,
    status: "Approved",
    date: "2026-11-13",
  },
  {
    patient: "Rajen Nayak",
    medicine: "Blood Pressure Tablets",
    qty: 30,
    status: "Pending",
    date: "2026-11-12",
  },
  {
    patient: "Kailash Singh",
    medicine: "Oral Rehydration",
    qty: 22,
    status: "Reviewed",
    date: "2026-11-10",
  },
  {
    patient: "Subhasini Jena",
    medicine: "Antacid",
    qty: 12,
    status: "Approved",
    date: "2026-11-09",
  },
];

export const inventoryAlerts = [
  { batch: "A-2048", medicine: "Amoxicillin", expiry: "2026-12-18", qty: 4 },
  { batch: "G-8811", medicine: "Cough Syrup", expiry: "2026-11-30", qty: 6 },
  { batch: "C-9004", medicine: "Vitamin D", expiry: "2026-11-20", qty: 10 },
];

export const faqs = [
  {
    q: "Who can donate medicines?",
    a: "Any verified donor can offer unopened and safe medicines with valid batch details.",
  },
  {
    q: "How are medicine requests approved?",
    a: "Requests are reviewed by admin staff and a qualified pharmacist before approval.",
  },
  {
    q: "Are donations tracked transparently?",
    a: "Yes. Every donation, inventory action, and distribution is logged for audit and reporting.",
  },
  {
    q: "How do I submit a prescription?",
    a: "Patients can upload scanned prescriptions through the request form and status panel.",
  },
];

export const publicStats = [
  { label: "Families served", value: "12.4K" },
  { label: "Medicines verified", value: "3.1K" },
  { label: "District camps", value: "46" },
  { label: "Volunteer network", value: "320" },
];

export const campaignData = [
  { name: "Eye Care", date: "12 Dec 2026", location: "Khandapada" },
  { name: "Mother & Child", date: "18 Dec 2026", location: "Narsinghpur" },
  { name: "Diabetes Clinic", date: "02 Jan 2027", location: "Boudh" },
];
