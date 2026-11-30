import { Menu, X, HeartPulse, Globe } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const navItems = [
  { to: "/", label: "home" },
  { to: "/about", label: "about" },
  { to: "/how-it-works", label: "howItWorks" },
  { to: "/donate", label: "donate" },
  { to: "/request", label: "request" },
  { to: "/camps", label: "camps" },
  { to: "/reports", label: "reports" },
  { to: "/contact", label: "contact" },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("preferred-language", lang);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-500 text-white shadow-lg shadow-emerald-100">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <div className="text-lg font-bold tracking-tight text-slate-900">
              Block Health Support
            </div>
            <div className="text-xs text-slate-500">
              Medicine Donation Portal
            </div>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? "text-primary-600" : "text-slate-600 hover:text-primary-600"}`
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
            <Globe className="h-4 w-4 text-slate-600" />
            <select
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="bg-transparent text-sm text-slate-700 outline-none"
              aria-label="Language selector"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="or">ଓଡ଼ିଆ</option>
            </select>
          </div>

          <NavLink
            to="/login"
            className="rounded-full border border-sky-600 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
          >
            {t("login")}
          </NavLink>
          <NavLink
            to="/register"
            className="rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:bg-primary-700"
          >
            {t("register")}
          </NavLink>
        </div>

        <button
          className="rounded-lg border border-slate-200 p-2 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white p-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-slate-700 hover:text-primary-600"
              >
                {t(item.label)}
              </NavLink>
            ))}
            <div className="mt-2 flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
              <Globe className="h-4 w-4 text-slate-600" />
              <select
                value={i18n.language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-700 outline-none"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="or">ଓଡ଼ିଆ</option>
              </select>
            </div>
            <NavLink
              to="/login"
              onClick={() => setOpen(false)}
              className="rounded-full border border-sky-600 px-4 py-2 text-center text-sm font-semibold text-sky-700"
            >
              {t("login")}
            </NavLink>
            <NavLink
              to="/register"
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary-600 px-4 py-2 text-center text-sm font-semibold text-white"
            >
              {t("register")}
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
