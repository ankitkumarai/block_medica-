export default function StatCard({ label, value, detail, tone = "sky" }) {
  const toneClasses = {
    sky: "bg-sky-50 text-sky-700",
    green: "bg-emerald-50 text-emerald-700",
    blue: "bg-indigo-50 text-indigo-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="card p-5">
      <div
        className={`mb-4 inline-flex rounded-xl px-3 py-2 text-sm font-semibold ${toneClasses[tone] || toneClasses.sky}`}
      >
        {label}
      </div>
      <div className="text-3xl font-bold text-slate-900">{value}</div>
      {detail && <p className="mt-2 text-sm text-slate-500">{detail}</p>}
    </div>
  );
}
