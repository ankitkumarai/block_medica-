import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import AboutPage from "./AboutPage";
import RequestPage from "./RequestPage";
import PatientDashboardPage from "./PatientDashboardPage";

export default function HomePage() {
  return (
    <>
      <section id="mission" className="mission-hero">
        <div className="mission-shell">
          <div className="mission-copy">
            <div className="mission-badge">Local Healthcare Initiative</div>
            <h1>
              Dedicated Medicine Aid for
              <span>Sanakhemundi Block</span>
            </h1>
            <p className="mission-description">
              We believe healthcare is a basic human right. SanaCare provides
              critical, life-saving medicines directly to the residents of
              Sanakhemundi block, Ganjam district, Odisha. Apply today to verify
              your address eligibility and receive support.
            </p>

            <div className="mission-stats">
              <div>
                <strong>26</strong>
                <span>Gram Panchayats</span>
              </div>
              <div>
                <strong>1,240+</strong>
                <span>Patients Served</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Free Delivery</span>
              </div>
            </div>

            <div className="mission-actions">
              <Link to="/#eligibility" className="mission-primary">
                Apply For Medicine
              </Link>
              <Link to="/#tracker" className="mission-secondary">
                Track Existing Request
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
