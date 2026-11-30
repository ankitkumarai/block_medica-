import { Router } from "express";
import Inventory from "../models/Inventory.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.get("/", protect, async (req, res) => {
  const inventory = await Inventory.find().sort({ createdAt: -1 });
  res.json({ inventory });
});

router.post(
  "/",
  protect,
  authorize("admin", "pharmacist"),
  async (req, res) => {
    const inventory = await Inventory.create({
      medicineName: req.body.medicineName,
      manufacturer: req.body.manufacturer,
      batchNumber: req.body.batchNumber,
      expiryDate: req.body.expiryDate,
      quantityReceived: Number(req.body.quantityReceived || 0),
      quantityAvailable: Number(req.body.quantityAvailable || 0),
      reservedQuantity: Number(req.body.reservedQuantity || 0),
      distributionQuantity: Number(req.body.distributionQuantity || 0),
      storageLocation: req.body.storageLocation || "Primary storage",
      verificationStatus: req.body.verificationStatus || "verified",
    });

    res.status(201).json({ inventory });
  },
);

router.get("/alerts", protect, async (req, res) => {
  const alerts = await Inventory.find({ verificationStatus: "verified" })
    .sort({ expiryDate: 1 })
    .limit(10);
  res.json({ alerts });
});

export default router;
