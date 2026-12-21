import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AboutPage from "./AboutPage";
import RequestPage from "./RequestPage";
import PatientDashboardPage from "./PatientDashboardPage";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <section id="mission" className="mission-hero">
        <div className="mission-shell">
          <div className="mission-copy">
            <div className="mission-badge">{t("hero.badge")}</div>
            <h1>
              {t("hero.titleLine1")}
              <span>{t("hero.titleLine2")}</span>
            </h1>
            <p className="mission-description">
              {t("hero.description")}
            </p>

            <div className="mission-stats">
              <div>
                <strong>26</strong>
                <span>{t("hero.stat1Label")}</span>
              </div>
              <div>
                <strong>1,240+</strong>
                <span>{t("hero.stat2Label")}</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>{t("hero.stat3Label")}</span>
              </div>
            </div>

            <div className="mission-actions">
              <Link to="/#eligibility" className="mission-primary">
                {t("hero.applyBtn")}
              </Link>
              <Link to="/#tracker" className="mission-secondary">
                {t("hero.trackBtn")}
              </Link>
            </div>
          </div>

          <div className="mission-visual" aria-hidden="true">
            <div className="orbit orbit-outer" />
            <div className="globe-symbol">
              <span className="globe-ring globe-ring-horizontal" />
              <span className="globe-ring globe-ring-vertical" />
              <span className="globe-axis" />
              <Plus className="globe-plus" />
            </div>
            <div className="orbit-rotator">
              <span className="orbit-dot orbit-dot-top" />
              <span className="orbit-dot orbit-dot-right" />
            </div>
          </div>
        </div>
      </section>
      <AboutPage />
      <RequestPage />
      <PatientDashboardPage />
    </>
  );
}
