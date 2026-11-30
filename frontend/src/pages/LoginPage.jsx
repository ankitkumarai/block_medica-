import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <div className="section-shell">
      <div className="mx-auto max-w-md card p-8">
        <h1 className="text-3xl font-black text-slate-900">Welcome back</h1>
        <p className="mt-2 text-slate-600">
          Access your donor, patient, or admin panel securely.
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              placeholder="••••••••"
            />
          </div>
          <button type="button" className="btn-primary w-full">
            Login
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          New here?{" "}
          <Link to="/register" className="font-semibold text-primary-600">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
