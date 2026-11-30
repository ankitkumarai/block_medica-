import { Router } from "express";
import Distribution from "../models/Distribution.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.post(
  "/",
  protect,
  authorize("admin", "pharmacist"),
  async (req, res) => {
    const distribution = await Distribution.create({
      request: req.body.request,
      inventory: req.body.inventory,
      patient: req.body.patient,
      medicineName: req.body.medicineName,
      quantity: Number(req.body.quantity || 0),
      distributedBy: req.user.id,
      collectionLocation: req.body.collectionLocation || "PHC Counter",
      status: req.body.status || "scheduled",
    });

    res.status(201).json({ distribution });
  },
);

router.get("/", protect, async (req, res) => {
  const distributions = await Distribution.find().sort({ createdAt: -1 });
  res.json({ distributions });
});

export default router;
