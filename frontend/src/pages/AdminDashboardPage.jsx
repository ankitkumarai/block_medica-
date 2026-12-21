import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Lightbulb,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { logoutAdmin } from "../data/adminAuth";
import {
  REQUEST_STATUS_ORDER,
  cycleRequestStatus,
  deleteRequest,
  fetchAllRequests,
  getAllRequests,
  subscribeToTrackedRequests,
  updateRequestStatus,
} from "../data/requestTracker";

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState(getAllRequests);
  const [query, setQuery] = useState("");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [prescriptionPreview, setPrescriptionPreview] = useState(null);
  const [prescriptionBlobUrl, setPrescriptionBlobUrl] = useState("");
  const [statusToast, setStatusToast] = useState(null);
  const toastTimerRef = useRef(null);
  const [isLightMode, setIsLightMode] = useState(
    () => localStorage.getItem("sanacare-theme") === "light",
  );

  const showStatusToast = (request, nextStatus) => {
    if (!nextStatus || !request) return;
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setStatusToast({
      key: Date.now(),
      id: request.id,
      name: request.name,
      prevStatus: request.status,
      status: nextStatus,
    });
    toastTimerRef.current = setTimeout(() => {
      setStatusToast(null);
    }, 4000);
  };

  const dismissToast = () => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setStatusToast(null);
  };

  const handleUndoStatus = () => {
    if (!statusToast?.prevStatus) return;
    updateRequestStatus(statusToast.id, statusToast.prevStatus);
    dismissToast();
  };

  useEffect(
    () => () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    fetchAllRequests();
    return subscribeToTrackedRequests(() => setRequests(getAllRequests()));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("sanacare-light", isLightMode);
    localStorage.setItem("sanacare-theme", isLightMode ? "light" : "dark");
  }, [isLightMode]);

  const handleLogout = () => {
    logoutAdmin();
    navigate("/");
  };

  useEffect(() => {
    const rawUrl = prescriptionPreview?.url;
    if (!rawUrl || !rawUrl.startsWith("data:")) {
      setPrescriptionBlobUrl(rawUrl || "");
      return undefined;
    }

    try {
      const [header, base64] = rawUrl.split(",");
      const mimeMatch = header.match(/data:(.*?);base64/);
      const mime = mimeMatch ? mimeMatch[1] : "application/octet-stream";
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      const objectUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
      setPrescriptionBlobUrl(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } catch {
      setPrescriptionBlobUrl(rawUrl);
      return undefined;
    }
  }, [prescriptionPreview]);

  const totalApplications = requests.length;
  const pendingReview = requests.filter(
    (item) => item.status?.toUpperCase() === "PENDING",
  ).length;
  const dispatchedOrders = requests.filter(
    (item) => item.status?.toUpperCase() === "DISPATCHED",
  ).length;
  const completedDeliveries = requests.filter(
    (item) => item.status?.toUpperCase() === "DELIVERED",
  ).length;

  const visibleRequests = requests.filter((request) =>
    `${request.id} ${request.name} ${request.panchayat}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  const activeSelectedRequest = selectedRequest
    ? requests.find((item) => item.id === selectedRequest.id) || null
    : null;

  const PROGRESS_STEPS = [
    { key: "PENDING", label: "Applied", step: 1 },
    { key: "APPROVED", label: "Approved", step: 2 },
    { key: "DISPATCHED", label: "Dispatched", step: 3 },
    { key: "DELIVERED", label: "Delivered", step: 4 },
  ];

  const activeStep = activeSelectedRequest
    ? PROGRESS_STEPS.find(
        (item) => item.key === activeSelectedRequest.status?.toUpperCase(),
      )?.step || 1
    : 1;

  const statCards = [
    {
      label: "TOTAL APPLICATIONS",
      value: totalApplications,
      accent: "border-l-[#06b6d4]",
    },
    {
      label: "PENDING REVIEW",
      value: pendingReview,
      accent: "border-l-[#f59e0b]",
    },
    {
      label: "DISPATCHED ORDERS",
      value: dispatchedOrders,
      accent: "border-l-[#8b5cf6]",
    },
    {
      label: "COMPLETED DELIVERIES",
      value: completedDeliveries,
      accent: "border-l-[#10b981]",
    },
  ];

  const cardSurface = isLightMode
    ? "border-slate-200 bg-white shadow-sm"
    : "border-slate-800/90 bg-[#0e1624] shadow-lg";

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isLightMode
          ? "bg-[#eef3f5] text-slate-900"
          : "bg-[#070d18] text-slate-100"
      }`}
    >
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur transition-colors duration-200 ${
          isLightMode
            ? "border-slate-200 bg-white/95"
            : "border-slate-800/80 bg-[#080f1d]/95"
        }`}
      >
        <div className="mx-auto flex h-[67px] w-full max-w-[1126px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center text-[#10b8a5]">
                <Plus className="h-7 w-7 stroke-[3]" />
              </span>
              <span
                className={`text-[22px] font-black tracking-tight ${
                  isLightMode ? "text-slate-900" : "text-white"
                }`}
              >
                SanaCare
              </span>
            </Link>
            <span
              className={`rounded border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${
                isLightMode
                  ? "border-teal-200 bg-teal-50 text-teal-700"
                  : "border-[#14534d] bg-[#0b2b28] text-[#17c9b2]"
              }`}
            >
              Volunteer Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setIsLightMode((current) => !current)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                isLightMode
                  ? "border-slate-300 bg-slate-100 text-slate-700 hover:border-slate-400 hover:text-slate-900"
                  : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white"
              }`}
            >
              {isLightMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className={`rounded-lg border px-4 py-1.5 text-sm font-semibold transition ${
                isLightMode
                  ? "border-red-300 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
                  : "border-red-500/60 bg-red-950/30 text-red-400 hover:bg-red-900/40 hover:text-red-300"
              }`}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1126px] px-4 py-10 sm:px-6">
        <div>
          <h1
            className={`text-3xl font-extrabold tracking-tight sm:text-[32px] ${
              isLightMode ? "text-slate-900" : "text-white"
            }`}
          >
            Admin Management Control Center
          </h1>
          <p
            className={`mt-2 text-sm ${
              isLightMode ? "text-slate-600" : "text-slate-400"
            }`}
          >
            Review prescriptions, confirm addresses, and process medicine delivery requests.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((card) => (
            <div
              key={card.label}
              className={`rounded-xl border border-l-[3px] ${card.accent} ${cardSurface} px-6 py-5`}
            >
              <p
                className={`text-[11px] font-bold uppercase tracking-[0.08em] ${
                  isLightMode ? "text-slate-500" : "text-slate-400"
                }`}
              >
                {card.label}
              </p>
              <p
                className={`mt-3 text-3xl font-black ${
                  isLightMode ? "text-slate-900" : "text-white"
                }`}
              >
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <div className={`mt-7 rounded-xl border p-4 ${cardSurface}`}>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              aria-label="Search medicine requests"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by patient name, Request ID, or Gram Panchayat..."
              className={`w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm focus:border-[#10b8a5] focus:outline-none ${
                isLightMode
                  ? "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                  : "border-slate-800 bg-[#09101c] text-slate-100 placeholder:text-slate-500"
              }`}
            />
          </div>
        </div>

        <div className={`mt-7 rounded-xl border p-6 ${cardSurface}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <h2
              className={`text-lg font-bold ${
                isLightMode ? "text-slate-900" : "text-white"
              }`}
            >
              All Medicine Requests
            </h2>
            <p
              className={`flex items-center gap-1.5 text-xs italic ${
                isLightMode ? "text-slate-500" : "text-slate-400"
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              <span>Tip: Click the Status badge to cycle statuses instantly.</span>
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr
                  className={`border-y text-xs font-semibold ${
                    isLightMode
                      ? "border-slate-200 text-slate-500"
                      : "border-slate-800 text-slate-400"
                  }`}
                >
                  <th className="py-3.5 pr-4">Request ID</th>
                  <th className="px-4 py-3.5">Patient Name</th>
                  <th className="px-4 py-3.5">Gram Panchayat</th>
                  <th className="px-4 py-3.5">Medicines</th>
                  <th className="px-4 py-3.5">Applied Date</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="py-3.5 pl-4">Actions</th>
                </tr>
              </thead>
              <tbody
                className={`divide-y ${
                  isLightMode ? "divide-slate-200" : "divide-slate-800/80"
                }`}
              >
                {visibleRequests.map((request) => (
                  <tr
                    key={request.id}
                    className={`transition ${
                      isLightMode ? "hover:bg-slate-50" : "hover:bg-slate-800/25"
                    }`}
                  >
                    <td
                      className={`whitespace-nowrap py-4 pr-4 font-bold ${
                        isLightMode ? "text-slate-900" : "text-white"
                      }`}
                    >
                      {request.id}
                    </td>
                    <td
                      className={`px-4 py-4 font-medium ${
                        isLightMode ? "text-slate-800" : "text-slate-200"
                      }`}
                    >
                      {request.name}
                    </td>
                    <td
                      className={`px-4 py-4 ${
                        isLightMode ? "text-slate-600" : "text-slate-300"
                      }`}
                    >
                      {request.panchayat}
                    </td>
                    <td
                      className={`max-w-[240px] px-4 py-4 ${
                        isLightMode ? "text-slate-600" : "text-slate-300"
                      }`}
                    >
                      {request.medicines ?? request.medicine}
                    </td>
                    <td
                      className={`whitespace-nowrap px-4 py-4 ${
                        isLightMode ? "text-slate-600" : "text-slate-300"
                      }`}
                    >
                      {request.date}
                    </td>
                    <td className="px-4 py-4">
                      <div className="group relative inline-flex">
                        <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-900 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white opacity-0 shadow transition group-hover:opacity-100">
                          CLICK TO CHANGE
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const nextStatus = cycleRequestStatus(request.id);
                            showStatusToast(request, nextStatus);
                          }}
                          className={`tracker-status cursor-pointer transition hover:opacity-85 tracker-status-${request.status.toLowerCase()}`}
                        >
                          {request.status}
                        </button>
                      </div>
                    </td>
                    <td className="py-4 pl-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(request)}
                          className={`rounded border px-3 py-1 text-xs font-semibold transition ${
                            isLightMode
                              ? "border-slate-300 bg-slate-100 text-slate-700 hover:border-slate-400 hover:bg-slate-200"
                              : "border-slate-700 bg-slate-800/80 text-slate-200 hover:border-slate-500 hover:bg-slate-700"
                          }`}
                        >
                          Review
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete request ${request.id}`}
                          title="Delete"
                          onClick={() => {
                            deleteRequest(request.id);
                            if (selectedRequest?.id === request.id) {
                              setSelectedRequest(null);
                            }
                          }}
                          className={`rounded border p-1.5 transition ${
                            isLightMode
                              ? "border-red-300 bg-red-50 text-red-600 hover:border-red-400 hover:bg-red-100"
                              : "border-red-500/40 bg-red-950/20 text-red-400 hover:border-red-400 hover:bg-red-900/30"
                          }`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {visibleRequests.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className={`py-10 text-center text-sm ${
                        isLightMode ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      No medicine requests match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {activeSelectedRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={() => setSelectedRequest(null)}
        >
          <div
            className={`max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl border shadow-2xl ${
              isLightMode
                ? "border-slate-200 bg-white text-slate-900"
                : "border-slate-800 bg-[#0e1624] text-slate-100"
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-request-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div
              className={`flex items-center justify-between border-b px-6 py-3.5 ${
                isLightMode ? "border-slate-200" : "border-slate-800"
              }`}
            >
              <h3
                id="review-request-title"
                className={`text-lg font-extrabold tracking-tight ${
                  isLightMode ? "text-slate-900" : "text-white"
                }`}
              >
                Review Request: {activeSelectedRequest.id}
              </h3>
              <button
                type="button"
                aria-label="Close review modal"
                onClick={() => setSelectedRequest(null)}
                className={`rounded-lg p-1 ${
                  isLightMode
                    ? "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-4">
              {/* 4-Step Progress Bar */}
              <div className="relative mb-4 grid grid-cols-4 items-start">
                <div
                  className={`absolute left-[12.5%] right-[12.5%] top-3.5 h-0.5 ${
                    isLightMode ? "bg-slate-200" : "bg-slate-800"
                  }`}
                />
                <div
                  className="absolute left-[12.5%] top-3.5 h-0.5 bg-emerald-500 transition-all duration-300"
                  style={{ width: `${((activeStep - 1) / 3) * 75}%` }}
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
                            ? "bg-emerald-500 text-white"
                            : isLightMode
                              ? "border border-slate-300 bg-white text-slate-400"
                              : "border border-slate-700 bg-slate-900 text-slate-400"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span
                        className={`mt-1.5 text-[11px] font-semibold ${
                          isReached
                            ? isLightMode
                              ? "text-slate-900"
                              : "text-slate-100"
                            : "text-slate-400"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Detail Rows */}
              <div
                className={`divide-y text-sm ${
                  isLightMode ? "divide-slate-200" : "divide-slate-800/80"
                }`}
              >
                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Patient Name:
                  </span>
                  <span
                    className={`font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.name}
                    {activeSelectedRequest.age || activeSelectedRequest.gender
                      ? ` (Age: ${activeSelectedRequest.age || "—"}, ${
                          activeSelectedRequest.gender || "—"
                        })`
                      : ""}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Contact Number:
                  </span>
                  <span
                    className={`font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.phone || "Not provided"}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Panchayat / Pin:
                  </span>
                  <span
                    className={`font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.panchayat} Gram Panchayat / PIN:{" "}
                    {activeSelectedRequest.postalCode || "—"}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Full Address:
                  </span>
                  <span
                    className={`font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.fullAddress || "Not provided"}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Caregiver:
                  </span>
                  <span
                    className={`font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.caregiver || "Not provided"}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    BPL ID / Ration Card:
                  </span>
                  <span
                    className={`font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.rationCard || "Not provided"}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Medicines Requested:
                  </span>
                  <span
                    className={`whitespace-pre-line font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.medicines ?? activeSelectedRequest.medicine}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Special Notes:
                  </span>
                  <span
                    className={`font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.specialNotes || "None"}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Applied Date:
                  </span>
                  <span
                    className={`font-semibold ${
                      isLightMode ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {activeSelectedRequest.date}
                  </span>
                </div>

                <div className="grid grid-cols-[165px_1fr] items-center gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Current Status:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`tracker-status tracker-status-${activeSelectedRequest.status.toLowerCase()}`}
                    >
                      {activeSelectedRequest.status}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {REQUEST_STATUS_ORDER.map((statusOption) => (
                        <button
                          key={statusOption}
                          type="button"
                          onClick={() => {
                            updateRequestStatus(
                              activeSelectedRequest.id,
                              statusOption,
                            );
                            showStatusToast(activeSelectedRequest, statusOption);
                          }}
                          className={`rounded border px-2 py-0.5 text-[10px] font-bold transition ${
                            activeSelectedRequest.status?.toUpperCase() ===
                            statusOption
                              ? "border-[#10b8a5] bg-[#10b8a5]/15 text-[#10b8a5]"
                              : isLightMode
                                ? "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
                          }`}
                        >
                          {statusOption}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-[165px_1fr] items-center gap-3 py-2">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Doctor&apos;s Prescription:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPrescriptionPreview({
                          id: activeSelectedRequest.id,
                          name: activeSelectedRequest.name,
                          fileName:
                            activeSelectedRequest.prescriptionFileName ||
                            "prescription.jpg",
                          url: activeSelectedRequest.prescriptionUrl || "",
                        })
                      }
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        isLightMode
                          ? "border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100"
                          : "border-teal-500/40 bg-teal-950/30 text-teal-300 hover:bg-teal-900/40"
                      }`}
                    >
                      <FileText className="h-4 w-4 shrink-0" />
                      <span>
                        {activeSelectedRequest.prescriptionFileName ||
                          "View Prescription"}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`flex justify-end border-t px-6 py-3 ${
                isLightMode ? "border-slate-200" : "border-slate-800"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className={`rounded-lg border px-5 py-2 text-xs font-bold transition ${
                  isLightMode
                    ? "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                    : "border-slate-700 bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {prescriptionPreview && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={() => setPrescriptionPreview(null)}
        >
          <div
            className={`w-full max-w-2xl overflow-hidden rounded-2xl border shadow-2xl ${
              isLightMode
                ? "border-slate-200 bg-white text-slate-900"
                : "border-slate-800 bg-[#0e1624] text-slate-100"
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="prescription-preview-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div
              className={`flex items-center justify-between border-b px-5 py-3.5 ${
                isLightMode ? "border-slate-200" : "border-slate-800"
              }`}
            >
              <div>
                <h4
                  id="prescription-preview-title"
                  className="text-sm font-bold"
                >
                  Doctor&apos;s Prescription — {prescriptionPreview.id} (
                  {prescriptionPreview.name})
                </h4>
                <p className="text-xs text-slate-400">
                  {prescriptionPreview.fileName}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close prescription preview"
                onClick={() => setPrescriptionPreview(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-auto p-5">
              {prescriptionPreview.url ? (
                prescriptionPreview.url.startsWith("data:application/pdf") ? (
                  <iframe
                    title="Doctor's Prescription PDF"
                    src={prescriptionBlobUrl}
                    className="h-[58vh] w-full rounded-lg border border-slate-700/40 bg-white"
                  />
                ) : (
                  <img
                    src={prescriptionBlobUrl || prescriptionPreview.url}
                    alt="Doctor's Prescription"
                    className="mx-auto max-h-[58vh] rounded-lg object-contain"
                  />
                )
              ) : (
                <div
                  className={`flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center ${
                    isLightMode
                      ? "border-slate-300 bg-slate-50 text-slate-600"
                      : "border-slate-700 bg-slate-900/50 text-slate-400"
                  }`}
                >
                  <FileText className="mb-3 h-10 w-10 text-[#10b8a5]" />
                  <p className="text-sm font-semibold">
                    {prescriptionPreview.fileName}
                  </p>
                  <p className="mt-1 max-w-sm text-xs">
                    File data was not stored for this earlier submission. Submit a
                    new request to attach and view the full JPG, PNG, or PDF
                    prescription here.
                  </p>
                </div>
              )}
            </div>

            <div
              className={`flex items-center justify-end gap-2 border-t px-5 py-3 ${
                isLightMode ? "border-slate-200" : "border-slate-800"
              }`}
            >
              {prescriptionPreview.url && (
                <>
                  <a
                    href={prescriptionBlobUrl || prescriptionPreview.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#10b8a5] px-3.5 py-1.5 text-xs font-bold text-[#10b8a5] transition hover:bg-[#10b8a5]/10"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open in New Tab
                  </a>
                  <a
                    href={prescriptionBlobUrl || prescriptionPreview.url}
                    download={prescriptionPreview.fileName}
                    className="rounded-lg bg-[#10b8a5] px-4 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-[#13c4aa]"
                  >
                    Download
                  </a>
                </>
              )}
              <button
                type="button"
                onClick={() => setPrescriptionPreview(null)}
                className={`rounded-lg border px-4 py-1.5 text-xs font-bold transition ${
                  isLightMode
                    ? "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                    : "border-slate-700 bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {statusToast && (
        <div
          key={statusToast.key}
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-50 w-[calc(100vw-2rem)] max-w-md overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-md transition ${
            isLightMode
              ? "border-slate-200/90 bg-white/95 text-slate-900 shadow-slate-300/50"
              : "border-slate-700/80 bg-[#0d1626]/95 text-slate-100 shadow-black/60"
          }`}
        >
          <div className="flex items-start gap-3.5 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30">
              <CheckCircle2 className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-500">
                  Status Updated
                </span>
                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={dismissToast}
                  className={`rounded-md p-1 transition ${
                    isLightMode
                      ? "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p
                className={`mt-1 text-sm font-semibold ${
                  isLightMode ? "text-slate-900" : "text-white"
                }`}
              >
                {statusToast.id} · {statusToast.name}
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className={isLightMode ? "text-slate-500" : "text-slate-400"}>
                    Changed to
                  </span>
                  <span
                    className={`tracker-status tracker-status-${statusToast.status.toLowerCase()}`}
                  >
                    {statusToast.status}
                  </span>
                </div>

                {statusToast.prevStatus && (
                  <button
                    type="button"
                    onClick={handleUndoStatus}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      isLightMode
                        ? "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                        : "border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700"
                    }`}
                  >
                    <RotateCcw className="h-3 w-3" />
                    Undo
                  </button>
                )}
              </div>
            </div>
          </div>

          <div
            className={`h-1 w-full ${
              isLightMode ? "bg-slate-100" : "bg-slate-800"
            }`}
          >
            <div className="animate-toast-shrink h-full bg-gradient-to-r from-emerald-500 to-teal-400" />
          </div>
        </div>
      )}
    </div>
  );
}
