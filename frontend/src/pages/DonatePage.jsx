import { useState } from "react";

export default function DonatePage() {
  const [form, setForm] = useState({
    name: "",
    medicine: "",
    manufacturer: "",
    batch: "",
    quantity: "",
    expiry: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Donation offer submitted successfully for review.");
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="section-shell">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-black text-slate-900">
          Donate medicine safely
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Submit donation details and help the block maintain a smarter, safer
          stock pipeline.
        </p>

        <form
          onSubmit={handleSubmit}
          className="card mt-10 grid gap-6 p-6 md:grid-cols-2"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Donor name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              placeholder="Enter your name"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Medicine name
            </label>
            <input
              name="medicine"
              value={form.medicine}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              placeholder="e.g. Paracetamol"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Manufacturer
            </label>
            <input
              name="manufacturer"
              value={form.manufacturer}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              placeholder="Manufacturer"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Batch number
            </label>
            <input
              name="batch"
              value={form.batch}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              placeholder="Batch no."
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
              placeholder="Qty"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Expiry date
            </label>
            <input
              name="expiry"
              type="date"
              value={form.expiry}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Upload package images
            </label>
            <input
              type="file"
              multiple
              className="w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3"
            />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="btn-primary">
              Submit donation offer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
