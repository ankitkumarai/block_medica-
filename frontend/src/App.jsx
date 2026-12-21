import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import DonatePage from "./pages/DonatePage";
import RequestPage from "./pages/RequestPage";
import MedicalCampsPage from "./pages/MedicalCampsPage";
import ReportsPage from "./pages/ReportsPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import DonorDashboardPage from "./pages/DonorDashboardPage";
import PatientDashboardPage from "./pages/PatientDashboardPage";
import {
  isAdminAuthenticated,
  loginAdmin,
  subscribeToAdminAuth,
} from "./data/adminAuth";

function ProtectedAdminRoute() {
  const [isAdmin, setIsAdmin] = useState(isAdminAuthenticated);
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(
    () => subscribeToAdminAuth(() => setIsAdmin(isAdminAuthenticated())),
    [],
  );

  if (isAdmin) {
    return <AdminDashboardPage />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!loginAdmin(adminId, password)) {
      setError("Invalid Admin ID or password.");
      return;
    }
    setAdminId("");
    setPassword("");
    setError("");
  };

  return (
    <div className="section-shell">
      <div className="mx-auto max-w-md card p-8">
        <h1 className="text-2xl font-black text-slate-900">Admin Access Required</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter the Admin ID and password to access the admin dashboard.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="gate-admin-id"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Admin ID
            </label>
            <input
              id="gate-admin-id"
              value={adminId}
              onChange={(event) => {
                setAdminId(event.target.value);
                setError("");
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
              placeholder="Enter Admin ID"
              autoComplete="username"
            />
          </div>
          <div>
            <label
              htmlFor="gate-admin-password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="gate-admin-password"
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900"
              placeholder="Enter Password"
              autoComplete="current-password"
            />
          </div>
          {error && (
            <p className="text-sm font-medium text-red-600" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn-primary w-full">
            Unlock Admin Page
          </button>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  const [isAdmin, setIsAdmin] = useState(isAdminAuthenticated);

  useEffect(
    () => subscribeToAdminAuth(() => setIsAdmin(isAdminAuthenticated())),
    [],
  );

  const isAdminDashboard = pathname === "/admin" && isAdmin;
  const isMissionLayout =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/request" ||
    pathname === "/patient" ||
    pathname === "/tracker" ||
    isAdminDashboard;
  const isFullScreenFlow = isAdminDashboard;

  useEffect(() => {
    if (pathname !== "/" || !hash) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <div
      className={
        isMissionLayout
          ? "mission-app min-h-screen"
          : "min-h-screen bg-slate-50 text-slate-900"
      }
    >
      {!isFullScreenFlow && <Navbar />}
      <main className={isFullScreenFlow ? "min-h-screen" : "min-h-[70vh]"}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/request" element={<RequestPage />} />
          <Route path="/camps" element={<MedicalCampsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin" element={<ProtectedAdminRoute />} />
          <Route path="/donor" element={<DonorDashboardPage />} />
          <Route path="/patient" element={<PatientDashboardPage />} />
          <Route path="/tracker" element={<PatientDashboardPage />} />
        </Routes>
      </main>
      {!isFullScreenFlow && <Footer />}
    </div>
  );
}
