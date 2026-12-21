import { useEffect } from "react";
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

export default function App() {
  const { pathname, hash } = useLocation();
  const isMissionLayout =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/request" ||
    pathname === "/patient" ||
    pathname === "/tracker";
  const isFullScreenFlow = false;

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
    <div className={isFullScreenFlow ? "min-h-screen" : isMissionLayout ? "mission-app min-h-screen" : "min-h-screen bg-slate-50 text-slate-900"}>
      <Navbar />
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
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/donor" element={<DonorDashboardPage />} />
          <Route path="/patient" element={<PatientDashboardPage />} />
          <Route path="/tracker" element={<PatientDashboardPage />} />
        </Routes>
      </main>
      {!isFullScreenFlow && <Footer />}
    </div>
  );
}
