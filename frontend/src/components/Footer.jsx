import { Globe, Mail, MapPin, Phone, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="sanacare-footer">
      <div className="sanacare-footer-inner">
        <div className="sanacare-footer-brand">
          <div className="sanacare-footer-brand-head">
            <span className="sanacare-footer-plus" aria-hidden="true">
              <Plus className="h-6 w-6 stroke-[3]" />
            </span>
            <div className="sanacare-footer-logo">
              SanaCare<span>.</span>
            </div>
          </div>
          <p>{t("footer.tagline")}</p>
        </div>

        <div className="sanacare-footer-card">
          <div className="sanacare-footer-card-title">
            <MapPin className="h-4 w-4 text-[#12bca4]" />
            <h2>{t("footer.officeTitle")}</h2>
          </div>
          <p>{t("footer.officeLine1")}</p>
          <p>{t("footer.officeLine2")}</p>
          <div className="sanacare-footer-meta">
            <a href="tel:+918917497595">
              <Phone className="h-3.5 w-3.5" />
              <span>{t("footer.emergencyContact")}</span>
            </a>
            <a href="mailto:mratha1009@gmail.com">
              <Mail className="h-3.5 w-3.5" />
              <span>mratha1009@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="sanacare-footer-card">
          <div className="sanacare-footer-card-title">
            <MapPin className="h-4 w-4 text-[#12bca4]" />
            <h2>{t("footer.clinicTitle")}</h2>
          </div>
          <p>{t("footer.clinicLine1")}</p>
          <p>{t("footer.clinicLine2")}</p>
          <p>{t("footer.clinicLine3")}</p>
          <div className="sanacare-footer-meta">
            <a
              href="https://instagram.com/getacurebbsr"
              target="_blank"
              rel="noreferrer"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>getacurebbsr</span>
            </a>
            <a href="https://getacure.co.in" target="_blank" rel="noreferrer">
              <Globe className="h-3.5 w-3.5" />
              <span>Getacure.co.in</span>
            </a>
            <a href="mailto:admin@getacure.co.in">
              <Mail className="h-3.5 w-3.5" />
              <span>admin@getacure.co.in</span>
            </a>
          </div>
        </div>
      </div>

      <div className="sanacare-footer-bottom">{t("footer.copyright")}</div>
    </footer>
  );
}
