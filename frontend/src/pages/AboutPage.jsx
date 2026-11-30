export default function AboutPage() {
  return (
    <div className="section-shell">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
          About our mission
        </p>
        <h1 className="mt-4 text-4xl font-black text-slate-900">
          A people-first medicine access network for the block
        </h1>
        <p className="mt-6 text-lg text-slate-600">
          Block Health Support Portal was created to reduce medicine wastage,
          improve transparency, and ensure that every vulnerable household
          receives timely and safe medical supplies.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          [
            "200+",
            "Verified donors",
            "Registered voluntary contributors supporting medicine drives.",
          ],
          [
            "11",
            "Villages under service",
            "Coordinated support across remote and underserved communities.",
          ],
          [
            "24/7",
            "Monitoring and review",
            "Transparent records for stock, rejection, and distribution activity.",
          ],
        ].map(([value, heading, text]) => (
          <div key={heading} className="card p-6">
            <div className="text-3xl font-black text-sky-700">{value}</div>
            <div className="mt-3 text-xl font-semibold text-slate-900">
              {heading}
            </div>
            <p className="mt-2 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
