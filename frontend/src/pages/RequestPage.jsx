import { useState } from "react";

export default function RequestPage() {
  const [form, setForm] = useState({
    patientName: "",
    village: "",
    medicine: "",
    quantity: "",
    notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Request submitted. Admin and pharmacist review is now pending.");
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="section-shell">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-black text-slate-900">
          Request medicines
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Share your need and upload a prescription if required for authorized
          review.
        </p>

        <form
          onSubmit={handleSubmit}
          className="card mt-10 grid gap-6 p-6 md:grid-cols-2"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Patient name
            </label>
            <input
              name="patientName"
              value={form.patientName}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Village
            </label>
            <input
              name="village"
              value={form.village}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Medicine requested
            </label>
            <input
              name="medicine"
              value={form.medicine}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Quantity
            </label>
            <input
              name="quantity"
              type="number"
              value={form.quantity}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Prescription upload
            </label>
            <input
              type="file"
              className="w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Medical notes
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows="4"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
            />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="btn-primary">
              Submit request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
