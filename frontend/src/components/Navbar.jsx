import { useEffect, useState } from "react";
import { Moon, Plus, Sun, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  isAdminAuthenticated,
  loginAdmin,
  subscribeToAdminAuth,
} from "../data/adminAuth";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const navigationItems = [
    {
      to: "/#mission",
      label: t("nav.mission"),
      className: "text-[#7f8c98] hover:text-slate-100",
    },
    {
      to: "/#founder",
      label: t("nav.founder"),
      className: "text-[#7f8c98] hover:text-slate-100",
    },
    {
      to: "/#eligibility",
      label: t("nav.eligibility"),
      className:
        "rounded-lg border border-[#078c90] px-5 py-2.5 text-[#11bfa7] hover:bg-cyan-500/10 hover:shadow-[0_0_16px_rgba(16,185,129,0.12)]",
    },
    {
      to: "/#tracker",
      label: t("nav.tracker"),
      className: "text-[#7f8c98] hover:text-slate-100",
    },
  ];
  const currentLang = i18n.language === "or" ? "or" : "en";
  const switchLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("preferred-language", lang);
  };
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isAdmin, setIsAdmin] = useState(isAdminAuthenticated);
  const [isLightMode, setIsLightMode] = useState(
    () => localStorage.getItem("sanacare-theme") === "light",
  );
  const navigate = useNavigate();

  useEffect(
    () => subscribeToAdminAuth(() => setIsAdmin(isAdminAuthenticated())),
    [],
  );

  useEffect(() => {
    document.documentElement.classList.toggle("sanacare-light", isLightMode);
    localStorage.setItem("sanacare-theme", isLightMode ? "light" : "dark");
  }, [isLightMode]);

  const closeModal = () => {
    setShowAdminLogin(false);
    setAdminId("");
    setPassword("");
    setLoginError("");
  };

  const handleLogin = (event) => {
    event.preventDefault();
    if (!loginAdmin(adminId, password)) {
      setLoginError(t("nav.invalidCredentials"));
      return;
    }

    closeModal();
    navigate("/admin");
  };

  return (
    <>
    <header className="mission-header sticky top-0 z-50 w-full">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[67px] w-full max-w-[1126px] items-center justify-between"
      >
        <Link to="/" className="flex items-center gap-3" aria-label="SanaCare home">
          <span className="relative h-11 w-11 text-[#10b8a5]">
            <Plus className="absolute left-[1px] top-0 h-11 w-11 stroke-[3]" />
          </span>
          <span className="text-[28px] font-black tracking-[-1px] text-white">
            SanaCare<span className="text-[#13c4aa]">.</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">
          {navigationItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`whitespace-nowrap text-[15px] font-medium antialiased transition-colors duration-200 ${item.className}`}
            >
              {item.label}
            </Link>
          ))}

          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center rounded-lg border border-[#26384c] p-0.5 text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => switchLanguage("en")}
              className={`rounded-md px-2.5 py-1 transition ${
                currentLang === "en"
                  ? "bg-[#10b8a5] !text-slate-950"
                  : "text-[#94a3b8] hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => switchLanguage("or")}
              className={`rounded-md px-2.5 py-1 transition ${
                currentLang === "or"
                  ? "bg-[#10b8a5] !text-slate-950"
                  : "text-[#94a3b8] hover:text-white"
              }`}
            >
              ଓଡ଼ିଆ
            </button>
          </div>

          <button
            type="button"
            aria-label="Toggle theme"
            className="ml-1 flex h-9 w-9 items-center justify-center text-[#d1dae3]"
            onClick={() => setIsLightMode((current) => !current)}
          >
            {isLightMode ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (isAdmin) {
                navigate("/admin");
              } else {
                setShowAdminLogin(true);
              }
            }}
            className="ml-1 whitespace-nowrap rounded-lg border border-[#26384c] px-4 py-2 text-[14px] font-semibold text-[#d6dee7]"
          >
            {t("nav.adminPortal")}
          </button>
        </div>
      </nav>
    </header>

    {showAdminLogin && (
      <div className="admin-login-backdrop" role="presentation" onMouseDown={closeModal}>
        <div
          className="admin-login-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-login-title"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <div className="admin-login-header">
            <h2 id="admin-login-title">{t("nav.adminLogin")}</h2>
            <button type="button" aria-label="Close admin login" onClick={closeModal}>
              <X />
            </button>
          </div>

          <form className="admin-login-form" onSubmit={handleLogin}>
            <div className="admin-login-field">
              <label htmlFor="admin-id">{t("nav.adminId")}</label>
              <input
                id="admin-id"
                value={adminId}
                onChange={(event) => setAdminId(event.target.value)}
                placeholder={t("nav.adminIdPlaceholder")}
                autoComplete="username"
              />
            </div>

            <div className="admin-login-field">
              <label htmlFor="admin-password">{t("nav.password")}</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setLoginError("");
                }}
                placeholder={t("nav.passwordPlaceholder")}
                autoComplete="current-password"
              />
            </div>

            {loginError && (
              <p className="mb-4 text-sm font-medium text-red-600" role="alert">
                {loginError}
              </p>
            )}

            <div className="admin-login-actions">
              <button type="button" className="admin-login-cancel" onClick={closeModal}>
                {t("nav.cancel")}
              </button>
              <button type="submit" className="admin-login-submit">
                {t("nav.login")}
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
    </>
  );
}
