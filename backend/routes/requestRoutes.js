import { Router } from "express";
import MedicineRequest from "../models/MedicineRequest.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.post("/", protect, async (req, res) => {
  const request = await MedicineRequest.create({
    patient: req.user.id,
    medicineName: req.body.medicineName,
    quantity: Number(req.body.quantity || 1),
    prescriptionRequired: Boolean(req.body.prescriptionRequired),
    prescriptionUrl: req.body.prescriptionUrl || "",
    collectionInstructions: req.body.collectionInstructions || "",
  });

  res.status(201).json({ request });
});

router.get("/my", protect, async (req, res) => {
  const requests = await MedicineRequest.find({ patient: req.user.id }).sort({
    createdAt: -1,
  });
  res.json({ requests });
});

router.get("/", protect, authorize("admin", "pharmacist"), async (req, res) => {
  const requests = await MedicineRequest.find().sort({ createdAt: -1 });
  res.json({ requests });
});

router.patch(
  "/:id/review",
  protect,
  authorize("admin", "pharmacist"),
  async (req, res) => {
    const request = await MedicineRequest.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status || "approved",
        reviewNote: req.body.reviewNote || "",
        approvedBy: req.user.id,
        collectionInstructions: req.body.collectionInstructions || "",
      },
      { new: true },
    );

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.json({ request });
  },
);

export default router;
