import { useEffect, useState } from "react";
import { FileText, Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  fetchAllRequests,
  getAllRequests,
  subscribeToTrackedRequests,
} from "../data/requestTracker";

const PROGRESS_STEPS = [
  { key: "PENDING", labelKey: "tracker.stepApplied", step: 1 },
  { key: "APPROVED", labelKey: "tracker.stepApproved", step: 2 },
  { key: "DISPATCHED", labelKey: "tracker.stepDispatched", step: 3 },
  { key: "DELIVERED", labelKey: "tracker.stepDelivered", step: 4 },
];

function getStepNumber(status) {
  const normalized = status?.toUpperCase();
  const match = PROGRESS_STEPS.find((item) => item.key === normalized);
  return match ? match.step : 1;
}

export default function PatientDashboardPage() {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [allRequests, setAllRequests] = useState(getAllRequests);
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    fetchAllRequests();
    return subscribeToTrackedRequests(() => setAllRequests(getAllRequests()));
  }, []);

  const visibleRequests = allRequests.filter((request) =>
    `${request.id} ${request.name} ${request.panchayat}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  const activeRequest = selectedRequest
    ? allRequests.find((item) => item.id === selectedRequest.id) || null
    : null;

  const activeStep = activeRequest ? getStepNumber(activeRequest.status) : 1;

  return (
    <section id="tracker" className="tracker-page">
      <div className="tracker-shell">
        <div className="tracker-heading">
          <h1>{t("tracker.heading")}</h1>
          <p>{t("tracker.subheading")}</p>
        </div>

        <div className="tracker-search">
          <div className="tracker-search-input">
            <Search className="tracker-search-icon" />
            <input
              aria-label="Search request ID"
              placeholder={t("tracker.searchPlaceholder")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <button type="button" onClick={() => setQuery(query.trim())}>
            {t("tracker.trackBtn")}
          </button>
        </div>

        <div className="tracker-table-card">
          <h2>{t("tracker.recentHeading")}</h2>
          <div className="tracker-table-wrap">
            <table className="tracker-table">
              <thead>
                <tr>
                  <th>{t("tracker.colId")}</th>
                  <th>{t("tracker.colName")}</th>
                  <th>{t("tracker.colPanchayat")}</th>
                  <th>{t("tracker.colMedicines")}</th>
                  <th>{t("tracker.colDate")}</th>
                  <th>{t("tracker.colStatus")}</th>
                  <th>{t("tracker.colActions")}</th>
                </tr>
              </thead>
              <tbody>
                {visibleRequests.map((request) => (
                  <tr key={request.id}>
                    <td className="tracker-request-id">{request.id}</td>
                    <td>{request.name}</td>
                    <td>{request.panchayat}</td>
                    <td className="tracker-medicines">
                      {request.medicines ?? request.medicine}
                    </td>
                    <td>{request.date}</td>
                    <td>
                      <span
                        className={`tracker-status tracker-status-${request.status.toLowerCase()}`}
                      >
                        {request.status}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="tracker-review"
                        onClick={() => setSelectedRequest(request)}
                      >
                        {t("tracker.reviewBtn")}
                      </button>
                    </td>
                  </tr>
                ))}
                {visibleRequests.length === 0 && (
                  <tr>
                    <td className="tracker-empty-state" colSpan="7">
                      {t("tracker.emptyState")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {activeRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={() => setSelectedRequest(null)}
        >
          <div
            className="tracker-modal max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-800 bg-[#0d1523] text-slate-100 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <h3
                id="application-modal-title"
                className="text-lg font-extrabold tracking-tight text-white"
              >
                {t("tracker.modalTitle", { id: activeRequest.id })}
              </h3>
              <button
                type="button"
                aria-label="Close application details"
                onClick={() => setSelectedRequest(null)}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-5">
              {/* 4-Step Progress Bar */}
              <div className="relative mb-6 grid grid-cols-4 items-start">
                <div className="absolute left-[12.5%] right-[12.5%] top-3.5 h-0.5 bg-slate-800" />
                <div
                  className="absolute left-[12.5%] top-3.5 h-0.5 bg-emerald-500 transition-all duration-300"
                  style={{
                    width: `${((activeStep - 1) / 3) * 75}%`,
                  }}
                />
                {PROGRESS_STEPS.map((item) => {
                  const isReached = activeStep >= item.step;
                  return (
                    <div
                      key={item.key}
                      className="relative z-10 flex flex-col items-center text-center"
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold transition ${
                          isReached
                            ? "bg-emerald-500 text-slate-950"
                            : "border border-slate-700 bg-slate-900 text-slate-400"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span
                        className={`mt-1.5 text-[11px] font-semibold ${
                          isReached ? "text-slate-100" : "text-slate-500"
                        }`}
                      >
                        {t(item.labelKey)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Detail Rows */}
              <div className="divide-y divide-slate-800/80 text-sm">
                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.patientNameLabel")}</span>
                  <span className="font-semibold text-white">
                    {activeRequest.name}
                    {activeRequest.age || activeRequest.gender
                      ? ` (${t("tracker.ageLabel")} ${activeRequest.age || "—"}, ${
                          activeRequest.gender || "—"
                        })`
                      : ""}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.contactLabel")}</span>
                  <span className="font-semibold text-white">
                    {activeRequest.phone || t("tracker.notProvided")}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.panchayatPinLabel")}</span>
                  <span className="font-semibold text-white">
                    {activeRequest.panchayat} {t("tracker.gramPanchayatSuffix")} /{" "}
                    {t("tracker.pinLabel")} {activeRequest.postalCode || "—"}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.fullAddressLabel")}</span>
                  <span className="font-semibold text-white">
                    {activeRequest.fullAddress || t("tracker.notProvided")}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.caregiverLabel")}</span>
                  <span className="font-semibold text-white">
                    {activeRequest.caregiver || t("tracker.notProvided")}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.rationLabel")}</span>
                  <span className="font-semibold text-white">
                    {activeRequest.rationCard || t("tracker.notProvided")}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.medicinesLabel")}</span>
                  <span className="whitespace-pre-line font-semibold text-white">
                    {activeRequest.medicines ?? activeRequest.medicine}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.notesLabel")}</span>
                  <span className="font-semibold text-white">
                    {activeRequest.specialNotes || t("tracker.none")}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.dateLabel")}</span>
                  <span className="font-semibold text-white">
                    {activeRequest.date}
                  </span>
                </div>

                <div className="grid grid-cols-[150px_1fr] items-center gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.statusLabel")}</span>
                  <div>
                    <span
                      className={`tracker-status tracker-status-${activeRequest.status.toLowerCase()}`}
                    >
                      {activeRequest.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-[150px_1fr] items-center gap-3 py-3">
                  <span className="text-slate-400">{t("tracker.prescriptionLabel")}</span>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200">
                    <FileText className="h-4 w-4 shrink-0 text-[#12bca4]" />
                    <span className="truncate">
                      {activeRequest.prescriptionFileName || "prescription_uploaded.jpg"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-800 px-6 py-4">
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-2 text-xs font-bold text-white transition hover:border-slate-500 hover:bg-slate-800"
              >
                {t("tracker.closeBtn")}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
