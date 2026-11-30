import mongoose from "mongoose";

const medicalCampSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    organizer: { type: String, default: "Block Health Office" },
    description: { type: String, default: "" },
    volunteerCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const MedicalCamp =
  mongoose.models.MedicalCamp ||
  mongoose.model("MedicalCamp", medicalCampSchema);
export default MedicalCamp;
