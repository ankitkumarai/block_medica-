import mongoose from "mongoose";

const medicineRequestSchema = new mongoose.Schema(
  {
    requestId: { type: String, unique: true, sparse: true, trim: true },
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    // Step 1: Address & Block Verification
    state: { type: String, default: "Odisha" },
    district: { type: String, default: "Ganjam" },
    block: { type: String, default: "Sanakhemundi" },
    gramPanchayat: { type: String, default: "" },
    postalCode: { type: String, default: "" },
    fullAddress: { type: String, default: "" },
    // Step 2: Patient Information
    patientName: { type: String, default: "" },
    patientAge: { type: String, default: "" },
    gender: { type: String, default: "" },
    patientPhone: { type: String, default: "" },
    caregiver: { type: String, default: "Not provided" },
    rationCard: { type: String, default: "Not provided" },
    // Step 3: Medical Details & Prescription
    medicineName: { type: String, default: "" },
    medicinesRequired: { type: String, default: "" },
    quantity: { type: Number, default: 1, min: 1 },
    prescriptionRequired: { type: Boolean, default: true },
    prescriptionUrl: { type: String, default: "" },
    prescriptionFileName: { type: String, default: "" },
    specialNotes: { type: String, default: "None" },
    appliedDate: { type: String, default: "" },
    status: {
      type: String,
      enum: [
        "PENDING",
        "APPROVED",
        "DISPATCHED",
        "DELIVERED",
        "REJECTED",
        "pending",
        "reviewed",
        "approved",
        "rejected",
        "distributed",
      ],
      default: "PENDING",
    },
    reviewNote: { type: String, default: "" },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    collectionInstructions: { type: String, default: "" },
  },
  { timestamps: true },
);

const MedicineRequest =
  mongoose.models.MedicineRequest ||
  mongoose.model("MedicineRequest", medicineRequestSchema);
export default MedicineRequest;
