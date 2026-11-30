import { Router } from "express";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.use(protect, authorize("admin"));

router.get("/dashboard", (req, res) => {
  res.json({
    stats: {
      totalRegisteredDonors: 1840,
      totalRegisteredPatients: 1265,
      totalDonations: 4230,
      verifiedMedicineBatches: 3150,
      availableMedicineStock: 28458,
      pendingRequests: 41,
      approvedRequests: 187,
      totalMedicineDistributed: 15890,
    },
    notifications: [
      "15 donor submissions awaiting pharmacist verification",
      "7 medicine batches nearing expiry",
      "Two patient requests require review",
    ],
  });
});

router.get("/users", (req, res) => {
  res.json({
    users: [
      { role: "donor", count: 1840 },
      { role: "patient", count: 1265 },
      { role: "admin", count: 12 },
    ],
  });
});

router.get("/reports", (req, res) => {
  res.json({
    monthlyDonations: [
      { month: "Jan", value: 320 },
      { month: "Feb", value: 390 },
    ],
    inventory: { total: 28458, expired: 18, reserved: 2560 },
    distributions: { thisMonth: 1284, lastMonth: 1037 },
  });
});

export default router;
