import { Link } from "react-router-dom";

export default function RegisterPage() {
  return (
    <div className="section-shell">
      <div className="mx-auto max-w-xl card p-8">
        <h1 className="text-3xl font-black text-slate-900">
          Create your account
        </h1>
        <p className="mt-2 text-slate-600">
          Register as a donor, patient, or authorized administrator.
        </p>

        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Role
            </label>
            <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <option>Donor</option>
              <option>Patient</option>
              <option>Admin</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              placeholder="name@example.com"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              placeholder="Create a password"
            />
          </div>
          <button type="button" className="btn-primary md:col-span-2">
            Register
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
