import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
  {
    medicineName: { type: String, required: true },
    manufacturer: { type: String, required: true },
    batchNumber: { type: String, required: true, unique: true },
    expiryDate: { type: Date, required: true },
    quantityReceived: { type: Number, required: true, min: 0 },
    quantityAvailable: { type: Number, required: true, min: 0 },
    reservedQuantity: { type: Number, default: 0, min: 0 },
    distributionQuantity: { type: Number, default: 0, min: 0 },
    storageLocation: { type: String, default: "Primary storage" },
    verificationStatus: {
      type: String,
      enum: ["verified", "pending", "rejected"],
      default: "pending",
    },
    sourceDonation: { type: mongoose.Schema.Types.ObjectId, ref: "Donation" },
  },
  { timestamps: true },
);

const Inventory =
  mongoose.models.Inventory || mongoose.model("Inventory", inventorySchema);
export default Inventory;
