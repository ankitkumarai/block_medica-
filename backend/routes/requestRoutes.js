import { Router } from "express";
import mongoose from "mongoose";
import MedicineRequest from "../models/MedicineRequest.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

const findByRequestOrObjectId = (id) => {
  if (mongoose.Types.ObjectId.isValid(id)) {
    return { $or: [{ requestId: id }, { _id: id }] };
  }
  return { requestId: id };
};

router.get("/public", async (req, res) => {
  try {
    const requests = await MedicineRequest.find().sort({ createdAt: -1 });
    res.json({ requests });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/public", async (req, res) => {
  try {
    const requestId =
      req.body.requestId || `SC-${Date.now().toString().slice(-6)}`;
    const appliedDate =
      req.body.appliedDate || new Date().toISOString().slice(0, 10);

    const request = await MedicineRequest.create({
      requestId,
      state: req.body.state || "Odisha",
      district: req.body.district || "Ganjam",
      block: req.body.block || "Sanakhemundi",
      gramPanchayat: req.body.gramPanchayat || "",
      postalCode: req.body.postalCode || "",
      fullAddress: req.body.fullAddress || "",
      patientName: req.body.patientName || "",
      patientAge: req.body.patientAge || "",
      gender: req.body.gender || "",
      patientPhone: req.body.patientPhone || "",
      caregiver: req.body.caregiver || "Not provided",
      rationCard: req.body.rationCard || "Not provided",
      medicineName:
        req.body.medicineName || req.body.medicinesRequired || "Medicine Aid",
      medicinesRequired: req.body.medicinesRequired || "",
      quantity: Number(req.body.quantity || 1),
      prescriptionRequired: true,
      prescriptionFileName: req.body.prescriptionFileName || "",
      prescriptionUrl: req.body.prescriptionUrl || "",
      specialNotes: req.body.specialNotes || "None",
      appliedDate,
      status: req.body.status || "PENDING",
    });

    res.status(201).json({ request });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/public/:id/status", async (req, res) => {
  try {
    const request = await MedicineRequest.findOneAndUpdate(
      findByRequestOrObjectId(req.params.id),
      { status: req.body.status || "PENDING" },
      { new: true },
    );

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.json({ request });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/public/:id", async (req, res) => {
  try {
    const deleted = await MedicineRequest.findOneAndDelete(
      findByRequestOrObjectId(req.params.id),
    );

    if (!deleted) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.json({ message: "Request deleted", id: req.params.id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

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
