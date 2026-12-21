import { useEffect, useState } from "react";
import { Moon, Plus, Sun, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const navigationItems = [
  { to: "/#mission", label: "Our Mission", className: "text-[#7f8c98] hover:text-slate-100" },
  {
    to: "/#founder",
    label: "Founder's Message",
    className: "text-[#7f8c98] hover:text-slate-100",
  },
  {
    to: "/#eligibility",
    label: "Check Eligibility",
    className:
      "rounded-lg border border-[#078c90] px-5 py-2.5 text-[#11bfa7] hover:bg-cyan-500/10 hover:shadow-[0_0_16px_rgba(16,185,129,0.12)]",
  },
  {
    to: "/#tracker",
    label: "Request Tracker",
    className: "text-[#7f8c98] hover:text-slate-100",
  },
];

export default function Navbar() {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [isLightMode, setIsLightMode] = useState(
    () => localStorage.getItem("sanacare-theme") === "light",
  );
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("sanacare-light", isLightMode);
    localStorage.setItem("sanacare-theme", isLightMode ? "light" : "dark");
  }, [isLightMode]);

  const closeModal = () => {
    setShowAdminLogin(false);
    setAdminId("");
    setPassword("");
  };

  const handleLogin = (event) => {
    event.preventDefault();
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

        <div className="flex items-center gap-9">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`whitespace-nowrap text-[16px] font-medium antialiased transition-colors duration-200 ${item.className}`}
            >
              {item.label}
            </Link>
          ))}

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
            onClick={() => setShowAdminLogin(true)}
            className="ml-1 rounded-lg border border-[#26384c] px-5 py-2.5 text-[14px] font-semibold text-[#d6dee7]"
          >
            Admin Portal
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
            <h2 id="admin-login-title">Admin Login</h2>
            <button type="button" aria-label="Close admin login" onClick={closeModal}>
              <X />
            </button>
          </div>

          <form className="admin-login-form" onSubmit={handleLogin}>
            <div className="admin-login-field">
              <label htmlFor="admin-id">Admin ID</label>
              <input
                id="admin-id"
                value={adminId}
                onChange={(event) => setAdminId(event.target.value)}
                placeholder="Enter Admin ID"
                autoComplete="username"
              />
            </div>

            <div className="admin-login-field">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter Password"
                autoComplete="current-password"
              />
            </div>

            <div className="admin-login-actions">
              <button type="button" className="admin-login-cancel" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="admin-login-submit">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
    </>
  );
}
