import mongoose from "mongoose";

const medicineRequestSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    medicineName: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    prescriptionRequired: { type: Boolean, default: false },
    prescriptionUrl: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "reviewed", "approved", "rejected", "distributed"],
      default: "pending",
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
