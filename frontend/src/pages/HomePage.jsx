import {
  ArrowRight,
  BadgeCheck,
  Building2,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Syringe,
  UserRoundCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTranslation } from "react-i18next";
import StatCard from "../components/StatCard";
import { publicStats, faqs, donationTrend } from "../data/mockData";

const services = [
  {
    icon: HeartHandshake,
    title: "Donation Review",
    text: "Registration, evaluation, and verification of medicine donation offers.",
  },
  {
    icon: ShieldCheck,
    title: "Inventory Watch",
    text: "Monitor batch expiry, stock levels, and safe distribution reserves.",
  },
  {
    icon: Stethoscope,
    title: "Patient Support",
    text: "Request, review, and allocate medicines with verified medical evidence.",
  },
  {
    icon: Building2,
    title: "Community Camps",
    text: "Coordinate health outreach among villages and remote habitations.",
  },
];

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-40" />
        <div className="section-shell relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
              <BadgeCheck className="h-4 w-4" />
              Trusted local health logistics
            </div>
            <h1 className="max-w-xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600">
              {t("heroSubtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/admin" className="btn-primary">
                {t("viewDashboard")}
              </Link>
              <Link to="/donate" className="btn-secondary">
                {t("becomeDonor")}
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-sky-100 to-emerald-100 font-bold text-sky-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <span>{t("trustedBy")}</span>
            </div>
          </div>

          <div className="card relative overflow-hidden p-6 shadow-soft">
            <div className="mb-6 rounded-2xl border border-sky-100 bg-white/80 p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                    Featured donor
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-slate-900">
                    Hon. S. Mohanty
                  </h4>
                </div>
                <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                  Verified
                </span>
              </div>
              <div className="flex justify-center">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
                  alt="Politician donor"
                  className="h-64 w-64 rounded-full border-4 border-sky-100 object-cover shadow-xl shadow-sky-100 sm:h-72 sm:w-72"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-sky-600 via-sky-500 to-emerald-500 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-sky-100">Medicine availability</p>
                  <h3 className="mt-2 text-3xl font-bold">28,458</h3>
                </div>
                <div className="rounded-2xl bg-white/20 p-3">
                  <Syringe className="h-8 w-8" />
                </div>
              </div>
              <div className="mt-8 h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={donationTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
                    <XAxis dataKey="month" stroke="#dbeafe" />
                    <YAxis stroke="#dbeafe" />
                    <Tooltip />
                    <Bar
                      dataKey="donations"
                      fill="#dbeafe"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="text-sm text-slate-500">Active donors</div>
                <div className="mt-2 text-2xl font-bold text-slate-900">
                  1840
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="text-sm text-slate-500">Patients served</div>
                <div className="mt-2 text-2xl font-bold text-slate-900">
                  1265
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-slate-900">
            {t("donationStats")}
          </h2>
          <Link
            to="/reports"
            className="text-sm font-semibold text-primary-600"
          >
            View full reports
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {publicStats.map((item, idx) => (
            <StatCard
              key={item.label}
              label={item.label}
              value={item.value}
              detail={idx === 3 ? "Across 11 villages" : "Community trusted"}
              tone={idx % 2 === 0 ? "sky" : "green"}
            />
          ))}
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            {t("howItWorksTitle")}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            A transparent journey from donation to patient care
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            [
              "01",
              "Donor support",
              "Verified donors submit medicine details, batch numbers, expiry dates, and package photos.",
            ],
            [
              "02",
              "Smart review",
              "Authorized staff inspect, accept or reject the donation based on compliance and safety checks.",
            ],
            [
              "03",
              "Distribution care",
              "Approved stock is reserved, assigned, and recorded for patient collection or home delivery support.",
            ],
          ].map(([step, title, text]) => (
            <div key={step} className="card p-6">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-lg font-bold text-primary-600">
                {step}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            {t("servicesTitle")}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Community health support at every step
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6">
              <div className="mb-4 inline-flex rounded-2xl bg-emerald-50 p-3 text-emerald-700">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            {t("faqTitle")}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Frequently asked questions
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.q} className="card p-5">
              <div className="mb-3 flex items-center gap-2 font-semibold text-slate-900">
                <UserRoundCheck className="h-5 w-5 text-sky-600" />
                {faq.q}
              </div>
              <p className="text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
