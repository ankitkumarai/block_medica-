import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    manufacturer: { type: String, required: true },
    batchNumber: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    quantityReceived: { type: Number, min: 0 },
    quantityAvailable: { type: Number, min: 0 },
    reservedQuantity: { type: Number, default: 0 },
    distributionQuantity: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["verified", "pending", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

const Medicine =
  mongoose.models.Medicine || mongoose.model("Medicine", medicineSchema);
export default Medicine;
