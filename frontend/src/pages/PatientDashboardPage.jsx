const requests = [
  {
    medicine: "Insulin",
    status: "Approved",
    date: "2026-11-14",
    instruction: "Collect from PHC Counter 2",
  },
  {
    medicine: "Blood Pressure Tablets",
    status: "In review",
    date: "2026-11-12",
    instruction: "Await pharmacist review",
  },
  {
    medicine: "Oral Rehydration",
    status: "Distributed",
    date: "2026-11-09",
    instruction: "Completed and recorded",
  },
];

export default function PatientDashboardPage() {
  return (
    <div className="section-shell">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Patient dashboard
          </p>
          <h1 className="mt-2 text-4xl font-black text-slate-900">
            Your request summary
          </h1>
        </div>
        <button className="btn-primary">New request</button>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="card p-5">
          <p className="text-sm text-slate-500">Open requests</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-900">04</h3>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Approved</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-900">12</h3>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Distributed</p>
          <h3 className="mt-3 text-3xl font-bold text-slate-900">16</h3>
        </div>
      </div>

      <div className="card mt-8 p-5">
        <h2 className="text-xl font-semibold text-slate-900">
          Request and distribution history
        </h2>
        <div className="mt-4 space-y-4">
          {requests.map((request) => (
            <div
              key={request.medicine}
              className="rounded-2xl border border-slate-200 p-4"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="font-semibold text-slate-900">
                    {request.medicine}
                  </div>
                  <div className="text-sm text-slate-500">{request.date}</div>
                </div>
                <span
                  className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${request.status === "Approved" ? "bg-emerald-50 text-emerald-700" : request.status === "In review" ? "bg-amber-50 text-amber-700" : "bg-sky-50 text-sky-700"}`}
                >
                  {request.status}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                {request.instruction}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
