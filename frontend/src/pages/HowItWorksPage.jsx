export default function HowItWorksPage() {
  return (
    <div className="section-shell">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Simple and secure
        </p>
        <h1 className="mt-4 text-4xl font-black text-slate-900">
          From donation offer to patient collection
        </h1>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-4">
        {[
          [
            "1",
            "Register",
            "Create a donor, patient, or admin account with verified identity information.",
          ],
          [
            "2",
            "Submit",
            "Donors add medicine details while patients upload prescriptions when needed.",
          ],
          [
            "3",
            "Review",
            "Administrators and pharmacists verify packaging, safety, and medical eligibility.",
          ],
          [
            "4",
            "Distribute",
            "Approved stock is reserved, recorded, and dispatched to the patient or camp site.",
          ],
        ].map(([step, title, text]) => (
          <div key={step} className="card p-6">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-lg font-bold text-sky-700">
              {step}
            </div>
            <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
            <p className="mt-3 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
