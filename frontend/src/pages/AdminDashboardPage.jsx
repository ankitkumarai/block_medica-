import {
  AlertTriangle,
  ArrowUpRight,
  ClipboardCheck,
  Package2,
  Pill,
  Truck,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  dashboardStats,
  donationTrend,
  recentDonations,
  recentRequests,
  inventoryAlerts,
} from "../data/mockData";

const statCards = [
  {
    label: "Total Registered Donors",
    value: dashboardStats.totalDonors,
    icon: ArrowUpRight,
    tone: "sky",
  },
  {
    label: "Total Registered Patients",
    value: dashboardStats.totalPatients,
    icon: ClipboardCheck,
    tone: "green",
  },
  {
    label: "Total Donations",
    value: dashboardStats.totalDonations,
    icon: Pill,
    tone: "blue",
  },
  {
    label: "Verified Medicine Batches",
    value: dashboardStats.verifiedBatches,
    icon: Package2,
    tone: "amber",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="section-shell">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            Admin dashboard
          </p>
          <h1 className="mt-2 text-4xl font-black text-slate-900">
            Block performance overview
          </h1>
        </div>
        <button className="btn-primary">Generate report</button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="card p-5">
            <div
              className={`mb-4 inline-flex rounded-xl p-2 ${tone === "sky" ? "bg-sky-100 text-sky-700" : tone === "green" ? "bg-emerald-100 text-emerald-700" : tone === "blue" ? "bg-indigo-100 text-indigo-700" : "bg-amber-100 text-amber-700"}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-sm text-slate-500">{label}</p>
            <h3 className="mt-3 text-3xl font-bold text-slate-900">{value}</h3>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Donation analytics
          </h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={donationTrend}>
                <defs>
                  <linearGradient id="donationFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="donations"
                  stroke="#2563eb"
                  fill="url(#donationFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Monthly distribution
          </h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={donationTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="distributed"
                  fill="#10b981"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Recent donation table
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-3">Donor</th>
                  <th className="p-3">Medicine</th>
                  <th className="p-3">Qty</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentDonations.map((row) => (
                  <tr key={row.donor} className="border-t border-slate-200">
                    <td className="p-3">{row.donor}</td>
                    <td className="p-3">{row.medicine}</td>
                    <td className="p-3">{row.quantity}</td>
                    <td className="p-3">
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Recent patient requests
          </h2>
          <div className="mt-4 space-y-4">
            {recentRequests.map((request) => (
              <div
                key={request.patient}
                className="rounded-2xl border border-slate-200 p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-900">
                      {request.patient}
                    </div>
                    <div className="text-sm text-slate-500">
                      {request.medicine}
                    </div>
                  </div>
                  <span className="rounded-full bg-sky-50 px-2 py-1 text-xs font-semibold text-sky-700">
                    {request.status}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                  <span>Qty: {request.qty}</span>
                  <span>{request.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Expiry alerts
          </h2>
          <div className="mt-4 space-y-4">
            {inventoryAlerts.map((alert) => (
              <div
                key={alert.batch}
                className="flex items-start gap-3 rounded-2xl bg-amber-50 p-4 text-amber-800"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5" />
                <div>
                  <div className="font-semibold">
                    {alert.medicine} · {alert.batch}
                  </div>
                  <div className="text-sm">
                    Expires: {alert.expiry} · Available: {alert.qty}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Notifications
          </h2>
          <div className="mt-4 space-y-4">
            {[
              "15 donor submissions awaiting pharmacist verification",
              "7 medicine batches near expiry in storage block 3",
              "Two patient requests require confirmation before dispatch",
            ].map((note) => (
              <div
                key={note}
                className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-600"
              >
                {note}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <button className="btn-primary">Add donor</button>
        <button className="btn-secondary">Review requests</button>
        <button className="btn-secondary">Log distribution</button>
      </div>
    </div>
  );
}
