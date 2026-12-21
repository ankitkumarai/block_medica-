import { useState } from "react";
import { CloudUpload, FileText, X } from "lucide-react";
import { Link } from "react-router-dom";
import { saveTrackedRequest } from "../data/requestTracker";

const gramPanchayats = [
  "Adapada",
  "Ambagam",
  "Chanamari",
  "Chudangapur",
  "Dayanidhipur",
  "Dengadi",
  "Erandra",
  "Gangapur",
  "Goutami",
  "Jura",
  "Kalarapadar",
  "Kanakarada",
  "Kansamari",
  "Kauddia",
  "Khallanngi",
  "Moulabhanja",
  "Padamari",
  "Padmapur",
  "Patiguda",
  "Pattapur",
  "Radhadeipur",
  "Ramachandrapur",
  "Sahapur",
  "Satapentha Gopalpur",
  "Singipur",
  "Taptapani Govindapur",
];

export default function RequestPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    state: "Odisha",
    district: "Ganjam",
    block: "Sanakhemundi",
    gramPanchayat: "",
    postalCode: "",
    fullAddress: "",
    patientName: "",
    patientAge: "",
    gender: "",
    patientPhone: "",
    caregiver: "",
    rationCard: "",
    medicinesRequired: "",
    specialNotes: "",
  });
  const [prescriptionFile, setPrescriptionFile] = useState(null);
  const [prescriptionError, setPrescriptionError] = useState("");
  const [isDraggingPrescription, setIsDraggingPrescription] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const selectPrescription = (file) => {
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      setPrescriptionFile(null);
      setPrescriptionError("Choose a JPG, PNG, or PDF prescription.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPrescriptionFile(null);
      setPrescriptionError("Prescription file must be 5 MB or smaller.");
      return;
    }

    setPrescriptionFile(file);
    setPrescriptionError("");
    setSubmitMessage("");
  };

  const handleMedicalSubmit = (event) => {
    event.preventDefault();
    if (!prescriptionFile) {
      setPrescriptionError("Upload the doctor's prescription to continue.");
      return;
    }

    const request = {
      id: `SC-${Date.now().toString().slice(-6)}`,
      name: form.patientName.trim(),
      panchayat: form.gramPanchayat,
      medicines: form.medicinesRequired.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: "PENDING",
    };

    try {
      saveTrackedRequest(request);
      setSubmitMessage(`Request ${request.id} is saved in this browser session.`);
    } catch (error) {
      console.error("Unable to save the medicine request for tracking.", error);
      setSubmitMessage("The request could not be saved in this browser. Please try again.");
    }
  };

  const isServiceArea =
    form.state.trim().toLowerCase() === "odisha" &&
    form.district.trim().toLowerCase() === "ganjam" &&
    form.block.trim().toLowerCase() === "sanakhemundi" &&
    gramPanchayats.includes(form.gramPanchayat);
  const hasValidPin = /^\d{6}$/.test(form.postalCode);
  const hasAddress = form.fullAddress.trim().length > 0;
  const isEligible = isServiceArea && hasValidPin && hasAddress;

  return (
    <div id="eligibility" className="verification-page">
      <div className="verification-shell">
        <div className="eligibility-page-heading">
          <h1>Eligibility Checker</h1>
          <p>
            Check if you qualify and request medicine support. Free service for residents
            <br />
            of Sanakhemundi Block only.
          </p>
        </div>

        <nav className={`stepper stepper-step-${step}`} aria-label="Registration progress">
          <div className={`step ${step === 1 ? "step-active" : step > 1 ? "step-complete" : ""}`}>
            <div className="step-marker">{step > 1 ? "✓" : "1"}</div>
            <div className="step-label">Verification</div>
          </div>
          <div className={`step ${step === 2 ? "step-active" : step > 2 ? "step-complete" : ""}`}>
            <div className="step-marker">{step > 2 ? "✓" : "2"}</div>
            <div className="step-label">Patient Info</div>
          </div>
          <div className={`step ${step === 3 ? "step-active" : ""}`}>
            <div className="step-marker">3</div>
            <div className="step-label">Medical Details</div>
          </div>
        </nav>

        <section className="verification-card">
          {step === 1 ? (
            <>
              <h1>Step 1: Address &amp; Block Verification</h1>
              <p className="subtitle">
                Verify if your residential address falls within our service area (Sanakhemundi block, Odisha).
              </p>

              <form key="address-verification" className="verification-form" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="state">State <span>*</span></label>
              <input id="state" name="state" value={form.state} onChange={handleChange} />
              <small>Must belong to Odisha State</small>
            </div>

            <div className="field">
              <label htmlFor="district">District <span>*</span></label>
              <input id="district" name="district" value={form.district} onChange={handleChange} />
              <small>Must belong to Ganjam District</small>
            </div>

            <div className="field">
              <label htmlFor="block">Block / Taluk <span>*</span></label>
              <input id="block" name="block" value={form.block} onChange={handleChange} />
              <small>Must be Sanakhemundi Block</small>
            </div>

            <div className="field">
              <label htmlFor="gramPanchayat">Gram Panchayat <span>*</span></label>
              <select id="gramPanchayat" name="gramPanchayat" value={form.gramPanchayat} onChange={handleChange}>
                <option value="">-- Select Gram Panchayat --</option>
                {gramPanchayats.map((gramPanchayat) => (
                  <option key={gramPanchayat} value={gramPanchayat}>
                    {gramPanchayat}
                  </option>
                ))}
              </select>
              <small>Select your local Gram Panchayat</small>
            </div>

            <div className="field field-full">
              <label htmlFor="postalCode">Postal PIN Code <span>*</span></label>
              <input
                id="postalCode"
                name="postalCode"
                inputMode="numeric"
                maxLength="6"
                placeholder="e.g. 761013"
                value={form.postalCode}
                onChange={handleChange}
              />
              <small>Valid PIN code: e.g., 761013, 761010, 761014</small>
            </div>

            <div className="field field-full field-address">
              <label htmlFor="fullAddress">Full Residential Address <span>*</span></label>
              <textarea
                id="fullAddress"
                name="fullAddress"
                placeholder="Enter your full village name, ward number, landmark, and house details..."
                value={form.fullAddress}
                onChange={handleChange}
              />
            </div>
              </form>

              <div className="eligibility-notice">
                <div className="eligibility-notice-icon">i</div>
                <div>
                  <strong>
                    {isEligible
                      ? "Address details complete"
                      : isServiceArea || !form.gramPanchayat
                        ? "Checking Address Eligibility..."
                        : "Address outside service area"}
                  </strong>
                  <p>
                    {isEligible
                      ? "Your address matches the Sanakhemundi service area. You may continue."
                      : "Complete all fields with an Odisha, Ganjam, Sanakhemundi address, a six-digit PIN code, and your full residential address."}
                  </p>
                </div>
              </div>

              {isEligible && (
                <div className="eligibility-actions">
                  <button
                    type="button"
                    className="eligibility-next"
                    onClick={() => setStep(2)}
                  >
                    Next Step
                  </button>
                </div>
              )}
            </>
          ) : step === 2 ? (
            <>
              <h1>Step 2: Patient Information</h1>
              <p className="subtitle">
                Enter the details of the patient who needs medicine. Ensure all details are accurate.
              </p>
              <form
                key="patient-information"
                className="verification-form patient-info-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  setStep(3);
                }}
              >
                <div className="field patient-name-field">
                  <label htmlFor="patientName">Patient&apos;s Full Name <span>*</span></label>
                  <input
                    id="patientName"
                    name="patientName"
                    value={form.patientName}
                    onChange={handleChange}
                    placeholder="Enter patient full name"
                    required
                  />
                </div>
                <div className="field patient-age-field">
                  <label htmlFor="patientAge">Patient&apos;s Age <span>*</span></label>
                  <input
                    id="patientAge"
                    name="patientAge"
                    type="number"
                    min="0"
                    max="120"
                    value={form.patientAge}
                    onChange={handleChange}
                    placeholder="Age"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="gender">Gender <span>*</span></label>
                  <select
                    id="gender"
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="patientPhone">Contact Mobile Number <span>*</span></label>
                  <input
                    id="patientPhone"
                    name="patientPhone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    value={form.patientPhone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="caregiver">Caregiver Name / Relation (Optional)</label>
                  <input
                    id="caregiver"
                    name="caregiver"
                    value={form.caregiver}
                    onChange={handleChange}
                    placeholder="Caregiver name / relation"
                  />
                </div>
                <div className="field">
                  <label htmlFor="rationCard">Ration Card Number / BPL ID (Optional)</label>
                  <input
                    id="rationCard"
                    name="rationCard"
                    value={form.rationCard}
                    onChange={handleChange}
                    placeholder="Ration card number / BPL ID"
                  />
                </div>
                <div className="patient-info-actions">
                  <button
                    type="button"
                    className="eligibility-back"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>
                  <button type="submit" className="eligibility-next">
                    Next Step
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <h1>Step 3: Medical Details &amp; Prescription</h1>
              <p className="subtitle">
                Provide the list of medicines required and upload a valid medical prescription.
              </p>
              <form
                key="medical-details"
                className="verification-form medical-details-form"
                onSubmit={handleMedicalSubmit}
              >
                <div className="field field-full medical-medicines">
                  <label htmlFor="medicinesRequired">Medicines Required <span>*</span></label>
                  <textarea
                    id="medicinesRequired"
                    name="medicinesRequired"
                    value={form.medicinesRequired}
                    onChange={handleChange}
                    placeholder={"List the medicine names and dosage clearly. Example:\n1. Metformin 500mg - 30 Tablets\n2. Amlodipine 5mg - 15 Tablets"}
                    required
                  />
                </div>

                <div className="field field-full">
                  <label htmlFor="prescriptionFile">Upload Doctor&apos;s Prescription <span>*</span></label>
                  <label
                    className={`prescription-upload-zone ${isDraggingPrescription ? "prescription-upload-dragging" : ""}`}
                    htmlFor="prescriptionFile"
                    onDragOver={(event) => {
                      event.preventDefault();
                      setIsDraggingPrescription(true);
                    }}
                    onDragLeave={() => setIsDraggingPrescription(false)}
                    onDrop={(event) => {
                      event.preventDefault();
                      setIsDraggingPrescription(false);
                      selectPrescription(event.dataTransfer.files[0]);
                    }}
                  >
                    <input
                      id="prescriptionFile"
                      className="prescription-file-input"
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                      required
                      onChange={(event) => selectPrescription(event.target.files[0])}
                    />
                    {prescriptionFile ? (
                      <div className="prescription-selected">
                        <FileText aria-hidden="true" />
                        <span>{prescriptionFile.name}</span>
                        <button
                          type="button"
                          aria-label="Remove prescription"
                          onClick={(event) => {
                            event.preventDefault();
                            setPrescriptionFile(null);
                            setPrescriptionError("");
                            const input = document.getElementById("prescriptionFile");
                            if (input) input.value = "";
                          }}
                        >
                          <X aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <CloudUpload className="prescription-upload-icon" aria-hidden="true" />
                        <span className="prescription-upload-prompt">
                          Drag &amp; drop prescription here, or <span>browse files</span>
                        </span>
                        <small>Supported formats: JPG, PNG, PDF (Max 5MB)</small>
                      </>
                    )}
                  </label>
                  {prescriptionError && (
                    <small className="prescription-error" role="alert">{prescriptionError}</small>
                  )}
                </div>

                <div className="field field-full">
                  <label htmlFor="specialNotes">Special Notes / Medical History (Optional)</label>
                  <textarea
                    id="specialNotes"
                    name="specialNotes"
                    value={form.specialNotes}
                    onChange={handleChange}
                    placeholder="Any special instructions or critical conditions we should be aware of..."
                  />
                </div>

                <label className="patient-declaration">
                  <input
                    type="checkbox"
                    name="patientDeclaration"
                    required
                  />
                  <span>
                    I hereby declare that the patient is a resident of Sanakhemundi Block and all
                    information, including the uploaded prescription, is genuine and correct.
                    <b> *</b>
                  </span>
                </label>

                {submitMessage && (
                  <p className="medical-submit-message" role="status">
                    {submitMessage}
                    {submitMessage.startsWith("Request ") && (
                      <>
                        {" "}
                        <Link to="/#tracker">Track request</Link>
                      </>
                    )}
                  </p>
                )}

                <div className="patient-info-actions">
                  <button
                    type="button"
                    className="eligibility-back"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </button>
                  <button type="submit" className="medical-submit-button">
                    Submit Help Request
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
