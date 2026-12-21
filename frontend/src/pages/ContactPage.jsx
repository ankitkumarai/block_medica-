export default function ContactPage() {
  return (
    <div className="section-shell">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-black text-slate-900">
          Contact the support desk
        </h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-slate-900">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li>Email: mratha1009@gmail.com</li>
              <li>Phone: 8917497595</li>
              <li>Instagram: @getacurebbsr</li>
              <li>Website: Getacure.co.in</li>
              <li>
                Address: Main Market Road, Pattapur, Sanakhemundi Block,
                Ganjam, Odisha - 761013
              </li>
            </ul>
          </div>
          <form className="card p-6">
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full name
              </label>
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                placeholder="Your name"
              />
            </div>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                placeholder="your@email.com"
              />
            </div>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Message
              </label>
              <textarea
                rows="4"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                placeholder="How can we help?"
              />
            </div>
            <button type="button" className="btn-primary">
              Send message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
