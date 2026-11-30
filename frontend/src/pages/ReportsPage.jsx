const reportCards = [
  { title: "Monthly donation reports", value: "₹ 3.4L" },
  { title: "Medicine inventory reports", value: "2,860 lines" },
  { title: "Expiry alerts", value: "18 batches" },
  { title: "Distribution summary", value: "1,284 packs" },
];

export default function ReportsPage() {
  return (
    <div className="section-shell">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-black text-slate-900">
          Public transparency reports
        </h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reportCards.map((card) => (
            <div key={card.title} className="card p-5">
              <p className="text-sm text-slate-500">{card.title}</p>
              <h3 className="mt-4 text-3xl font-bold text-slate-900">
                {card.value}
              </h3>
            </div>
          ))}
        </div>

        <div className="card mt-8 p-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Access and privacy policy
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
            <li>
              Donation and distribution data is shared with privacy protections
              and public transparency standards.
            </li>
            <li>
              Patient prescriptions and health documents remain restricted to
              authorized personnel only.
            </li>
            <li>
              Exported reports are protected with role-based access
              restrictions.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
