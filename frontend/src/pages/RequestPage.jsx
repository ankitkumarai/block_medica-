import { useState } from "react";
import { CloudUpload, FileText, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { saveTrackedRequest, submitMedicineRequest } from "../data/requestTracker";

const VALID_PIN_CODES = ["761013", "761010", "761014"];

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
  const { t } = useTranslation();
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
  const [prescriptionDataUrl, setPrescriptionDataUrl] = useState("");
  const [prescriptionError, setPrescriptionError] = useState("");
  const [isDraggingPrescription, setIsDraggingPrescription] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "postalCode") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 6);
      setForm({ ...form, postalCode: digitsOnly });
      return;
    }
    setForm({ ...form, [name]: value });
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () =>
        resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsDataURL(file);
    });

  const selectPrescription = (file) => {
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      setPrescriptionFile(null);
      setPrescriptionDataUrl("");
      setPrescriptionError(t("eligibility.prescriptionTypeError"));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPrescriptionFile(null);
      setPrescriptionDataUrl("");
      setPrescriptionError(t("eligibility.prescriptionSizeError"));
      return;
    }

    setPrescriptionFile(file);
    setPrescriptionError("");
    setSubmitMessage("");

    readFileAsDataUrl(file)
      .then((dataUrl) => setPrescriptionDataUrl(dataUrl))
      .catch(() => setPrescriptionDataUrl(""));
  };

  const handleMedicalSubmit = async (event) => {
    event.preventDefault();
    if (!prescriptionFile) {
      setPrescriptionError(t("eligibility.prescriptionRequiredError"));
      return;
    }

    setIsSubmitting(true);
    try {
      const resolvedPrescriptionUrl =
        prescriptionDataUrl || (await readFileAsDataUrl(prescriptionFile));

      const request = {
        id: `SC-${Date.now().toString().slice(-6)}`,
        state: form.state.trim(),
        district: form.district.trim(),
        block: form.block.trim(),
        name: form.patientName.trim(),
        age: form.patientAge.trim(),
        gender: form.gender,
        phone: form.patientPhone.trim(),
        panchayat: form.gramPanchayat,
        postalCode: form.postalCode.trim(),
        fullAddress: `${form.fullAddress.trim()}, Block: ${form.block.trim()}, District: ${form.district.trim()}, State: ${form.state.trim()}`,
        caregiver: form.caregiver.trim() || "Not provided",
        rationCard: form.rationCard.trim() || "Not provided",
        medicines: form.medicinesRequired.trim(),
        specialNotes: form.specialNotes.trim() || "None",
        date: new Date().toISOString().slice(0, 10),
        status: "PENDING",
        prescriptionFileName: prescriptionFile.name,
        prescriptionUrl: resolvedPrescriptionUrl,
      };

      const { request: saved } = await submitMedicineRequest(request);
      setSubmitMessage(t("eligibility.savedSuccess", { id: saved.id }));
    } catch (error) {
      console.error("Unable to save the medicine request for tracking.", error);
      setSubmitMessage(t("eligibility.saveError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const isServiceArea =
    form.state.trim().toLowerCase() === "odisha" &&
    form.district.trim().toLowerCase() === "ganjam" &&
    form.block.trim().toLowerCase() === "sanakhemundi" &&
    gramPanchayats.includes(form.gramPanchayat);
  const hasInvalidPin =
    form.postalCode.length === 6 && !VALID_PIN_CODES.includes(form.postalCode);
  const hasValidPin = VALID_PIN_CODES.includes(form.postalCode);
  const hasAddress = form.fullAddress.trim().length > 0;
  const isEligible = isServiceArea && hasValidPin && hasAddress;

  return (
    <div id="eligibility" className="verification-page">
      <div className="verification-shell">
        <div className="eligibility-page-heading">
          <h1>{t("eligibility.title")}</h1>
          <p>
            {t("eligibility.subtitleLine1")}
            <br />
            {t("eligibility.subtitleLine2")}
          </p>
        </div>

        <nav className={`stepper stepper-step-${step}`} aria-label="Registration progress">
          <div className={`step ${step === 1 ? "step-active" : step > 1 ? "step-complete" : ""}`}>
            <div className="step-marker">{step > 1 ? "✓" : "1"}</div>
            <div className="step-label">{t("eligibility.step1Label")}</div>
          </div>
          <div className={`step ${step === 2 ? "step-active" : step > 2 ? "step-complete" : ""}`}>
            <div className="step-marker">{step > 2 ? "✓" : "2"}</div>
            <div className="step-label">{t("eligibility.step2Label")}</div>
          </div>
          <div className={`step ${step === 3 ? "step-active" : ""}`}>
            <div className="step-marker">3</div>
            <div className="step-label">{t("eligibility.step3Label")}</div>
          </div>
        </nav>

        <section className="verification-card">
          {step === 1 ? (
            <>
              <h1>{t("eligibility.step1Heading")}</h1>
              <p className="subtitle">{t("eligibility.step1Sub")}</p>

              <form key="address-verification" className="verification-form" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="state">{t("eligibility.state")} <span>*</span></label>
              <input id="state" name="state" value={form.state} onChange={handleChange} />
              <small>{t("eligibility.stateHint")}</small>
            </div>

            <div className="field">
              <label htmlFor="district">{t("eligibility.district")} <span>*</span></label>
              <input id="district" name="district" value={form.district} onChange={handleChange} />
              <small>{t("eligibility.districtHint")}</small>
            </div>

            <div className="field">
              <label htmlFor="block">{t("eligibility.block")} <span>*</span></label>
              <input id="block" name="block" value={form.block} onChange={handleChange} />
              <small>{t("eligibility.blockHint")}</small>
            </div>

            <div className="field">
              <label htmlFor="gramPanchayat">{t("eligibility.gramPanchayat")} <span>*</span></label>
              <select id="gramPanchayat" name="gramPanchayat" value={form.gramPanchayat} onChange={handleChange}>
                <option value="">{t("eligibility.selectGramPanchayat")}</option>
                {gramPanchayats.map((gramPanchayat) => (
                  <option key={gramPanchayat} value={gramPanchayat}>
                    {gramPanchayat}
                  </option>
                ))}
              </select>
              <small>{t("eligibility.gramPanchayatHint")}</small>
            </div>

            <div className="field field-full">
              <label htmlFor="postalCode">{t("eligibility.postalCode")} <span>*</span></label>
              <input
                id="postalCode"
                name="postalCode"
                inputMode="numeric"
                maxLength="6"
                placeholder={t("eligibility.postalCodePlaceholder")}
                value={form.postalCode}
                onChange={handleChange}
                className={hasInvalidPin ? "!border-red-500 focus:!border-red-500" : ""}
              />
              {hasInvalidPin ? (
                <p className="mt-2 text-sm font-medium text-red-500" role="alert">
                  {t("eligibility.invalidPinError")}
                </p>
              ) : (
                <small>{t("eligibility.postalCodeHint")}</small>
              )}
            </div>

            <div className="field field-full field-address">
              <label htmlFor="fullAddress">{t("eligibility.fullAddress")} <span>*</span></label>
              <textarea
                id="fullAddress"
                name="fullAddress"
                placeholder={t("eligibility.fullAddressPlaceholder")}
                value={form.fullAddress}
                onChange={handleChange}
              />
            </div>
              </form>

              <div
                className={`eligibility-notice ${
                  isEligible ? "eligibility-notice-complete" : ""
                }`}
              >
                <div className="eligibility-notice-icon">
                  {isEligible ? "✓" : "i"}
                </div>
                <div>
                  <strong>
                    {isEligible
                      ? t("eligibility.noticeCompleteTitle")
                      : hasInvalidPin
                        ? t("eligibility.noticeInvalidPinTitle")
                        : isServiceArea || !form.gramPanchayat
                          ? t("eligibility.noticeCheckingTitle")
                          : t("eligibility.noticeOutsideTitle")}
                  </strong>
                  <p>
                    {isEligible
                      ? t("eligibility.noticeCompleteDesc")
                      : hasInvalidPin
                        ? t("eligibility.noticeInvalidPinDesc")
                        : t("eligibility.noticeDefaultDesc")}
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
                    {t("eligibility.nextStep")}
                  </button>
                </div>
              )}
            </>
          ) : step === 2 ? (
            <>
              <h1>{t("eligibility.step2Heading")}</h1>
              <p className="subtitle">{t("eligibility.step2Sub")}</p>
              <form
                key="patient-information"
                className="verification-form patient-info-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  setStep(3);
                }}
              >
                <div className="field patient-name-field">
                  <label htmlFor="patientName">{t("eligibility.patientName")} <span>*</span></label>
                  <input
                    id="patientName"
                    name="patientName"
                    value={form.patientName}
                    onChange={handleChange}
                    placeholder={t("eligibility.patientNamePlaceholder")}
                    required
                  />
                </div>
                <div className="field patient-age-field">
                  <label htmlFor="patientAge">{t("eligibility.patientAge")} <span>*</span></label>
                  <input
                    id="patientAge"
                    name="patientAge"
                    type="number"
                    min="0"
                    max="120"
                    value={form.patientAge}
                    onChange={handleChange}
                    placeholder={t("eligibility.patientAgePlaceholder")}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="gender">{t("eligibility.gender")} <span>*</span></label>
                  <select
                    id="gender"
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">{t("eligibility.selectGender")}</option>
                    <option value="Male">{t("eligibility.male")}</option>
                    <option value="Female">{t("eligibility.female")}</option>
                    <option value="Other">{t("eligibility.other")}</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="patientPhone">{t("eligibility.contactPhone")} <span>*</span></label>
                  <input
                    id="patientPhone"
                    name="patientPhone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    value={form.patientPhone}
                    onChange={handleChange}
                    placeholder={t("eligibility.contactPhonePlaceholder")}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="caregiver">{t("eligibility.caregiver")}</label>
                  <input
                    id="caregiver"
                    name="caregiver"
                    value={form.caregiver}
                    onChange={handleChange}
                    placeholder={t("eligibility.caregiverPlaceholder")}
                  />
                </div>
                <div className="field">
                  <label htmlFor="rationCard">{t("eligibility.rationCard")}</label>
                  <input
                    id="rationCard"
                    name="rationCard"
                    value={form.rationCard}
                    onChange={handleChange}
                    placeholder={t("eligibility.rationCardPlaceholder")}
                  />
                </div>
                <div className="patient-info-actions">
                  <button
                    type="button"
                    className="eligibility-back"
                    onClick={() => setStep(1)}
                  >
                    {t("eligibility.back")}
                  </button>
                  <button type="submit" className="eligibility-next">
                    {t("eligibility.nextStep")}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <h1>{t("eligibility.step3Heading")}</h1>
              <p className="subtitle">{t("eligibility.step3Sub")}</p>
              <form
                key="medical-details"
                className="verification-form medical-details-form"
                onSubmit={handleMedicalSubmit}
              >
                <div className="field field-full medical-medicines">
                  <label htmlFor="medicinesRequired">{t("eligibility.medicinesRequired")} <span>*</span></label>
                  <textarea
                    id="medicinesRequired"
                    name="medicinesRequired"
                    value={form.medicinesRequired}
                    onChange={handleChange}
                    placeholder={t("eligibility.medicinesPlaceholder")}
                    required
                  />
                </div>

                <div className="field field-full">
                  <label htmlFor="prescriptionFile">{t("eligibility.uploadPrescription")} <span>*</span></label>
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
                            setPrescriptionDataUrl("");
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
                          {t("eligibility.dragDrop")} <span>{t("eligibility.browseFiles")}</span>
                        </span>
                        <small>{t("eligibility.supportedFormats")}</small>
                      </>
                    )}
                  </label>
                  {prescriptionError && (
                    <small className="prescription-error" role="alert">{prescriptionError}</small>
                  )}
                </div>

                <div className="field field-full">
                  <label htmlFor="specialNotes">{t("eligibility.specialNotes")}</label>
                  <textarea
                    id="specialNotes"
                    name="specialNotes"
                    value={form.specialNotes}
                    onChange={handleChange}
                    placeholder={t("eligibility.specialNotesPlaceholder")}
                  />
                </div>

                <label className="patient-declaration">
                  <input
                    type="checkbox"
                    name="patientDeclaration"
                    required
                  />
                  <span>
                    {t("eligibility.declaration")}
                    <b> *</b>
                  </span>
                </label>

                {submitMessage && (
                  <p className="medical-submit-message" role="status">
                    {submitMessage}
                    {submitMessage.includes("SC-") && (
                      <>
                        {" "}
                        <Link to="/#tracker">{t("eligibility.trackRequestLink")}</Link>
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
                    {t("eligibility.back")}
                  </button>
                  <button
                    type="submit"
                    className="medical-submit-button"
                    disabled={isSubmitting}
                  >
                    {t("eligibility.submitHelpRequest")}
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
