import { campaignData } from "../data/mockData";

export default function MedicalCampsPage() {
  return (
    <div className="section-shell">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
          Community outreach
        </p>
        <h1 className="mt-4 text-4xl font-black text-slate-900">
          Medical camps and field support
        </h1>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {campaignData.map((camp) => (
          <div key={camp.name} className="card p-6">
            <div className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
              Upcoming camp
            </div>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              {camp.name}
            </h3>
            <p className="mt-2 text-slate-600">{camp.date}</p>
            <p className="mt-1 text-slate-500">{camp.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
