import mongoose from "mongoose";

const distributionSchema = new mongoose.Schema(
  {
    request: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MedicineRequest",
      required: true,
    },
    inventory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Inventory",
      required: true,
    },
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    medicineName: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    distributedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    collectionLocation: { type: String, default: "PHC Counter" },
    status: {
      type: String,
      enum: ["scheduled", "collected", "completed"],
      default: "scheduled",
    },
  },
  { timestamps: true },
);

const Distribution =
  mongoose.models.Distribution ||
  mongoose.model("Distribution", distributionSchema);
export default Distribution;
