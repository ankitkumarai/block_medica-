const donations = [
  {
    medicine: "Paracetamol 650",
    quantity: 120,
    status: "Verified",
    date: "2026-11-12",
  },
  {
    medicine: "Vitamin C",
    quantity: 200,
    status: "Pending",
    date: "2026-11-08",
  },
  {
    medicine: "Cough Syrup",
    quantity: 50,
    status: "Rejected",
    date: "2026-11-05",
  },
];

export default function DonorDashboardPage() {
  return (
    <div className="section-shell">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            Donor dashboard
          </p>
          <h1 className="mt-2 text-4xl font-black text-slate-900">
            Thank you for your support
          </h1>
        </div>
        <button className="btn-primary">New donation</button>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="card p-5">
          <p className="text-sm text-slate-500">Donations submitted</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-900">28</h3>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Validated batches</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-900">22</h3>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Pending review</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-900">03</h3>
        </div>
      </div>

      <div className="card mt-8 p-5">
        <h2 className="text-xl font-semibold text-slate-900">
          Donation history
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-3">Medicine</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((row) => (
                <tr key={row.medicine} className="border-t border-slate-200">
                  <td className="p-3">{row.medicine}</td>
                  <td className="p-3">{row.quantity}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${row.status === "Verified" ? "bg-emerald-50 text-emerald-700" : row.status === "Pending" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="p-3">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
