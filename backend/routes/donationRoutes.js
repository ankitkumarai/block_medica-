import { Router } from "express";
import Donation from "../models/Donation.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.post("/", protect, async (req, res) => {
  const payload = {
    donor: req.user.id,
    medicineName: req.body.medicineName,
    manufacturer: req.body.manufacturer,
    batchNumber: req.body.batchNumber,
    quantity: Number(req.body.quantity || 0),
    expiryDate: req.body.expiryDate,
    packagePhotoUrls: req.body.packagePhotoUrls || [],
  };

  const donation = await Donation.create(payload);
  res.status(201).json({ donation });
});

router.get("/my", protect, async (req, res) => {
  const donations = await Donation.find({ donor: req.user.id }).sort({
    createdAt: -1,
  });
  res.json({ donations });
});

router.get(
  "/",
  protect,
  authorize("admin", "donor", "pharmacist"),
  async (req, res) => {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json({ donations });
  },
);

router.patch(
  "/:id/review",
  protect,
  authorize("admin", "pharmacist"),
  async (req, res) => {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      {
        verificationStatus: req.body.verificationStatus || "accepted",
        reviewNote: req.body.reviewNote || "",
        reviewedBy: req.user.id,
      },
      { new: true },
    );

    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    res.json({ donation });
  },
);

export default router;
