import { Heart, Trophy } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <section id="founder" className="founder-page">
      <div className="founder-heading">
        <h1>{t("founder.heading")}</h1>
        <p>{t("founder.subheading")}</p>
      </div>

      <article className="founder-card">
        <div className="founder-photo">
          <img src="/_DSC9745.JPG.jpeg" alt="Manoj Kumar Ratha" />
          <div className="founder-photo-label">{t("founder.photoLabel")}</div>
        </div>

        <div className="founder-message">
          <h2>{t("founder.name")}</h2>
          <div className="founder-role">{t("founder.role")}</div>

          <blockquote>{t("founder.quote")}</blockquote>

          <div className="founder-awards">
            <div>
              <Trophy className="founder-award-icon founder-award-gold" />
              <span>{t("founder.award1")}</span>
            </div>
            <div>
              <Heart className="founder-award-icon founder-award-heart" />
              <span>{t("founder.award2")}</span>
            </div>
          </div>

          <div className="founder-contact">
            <span>
              {t("founder.emailLabel")}{" "}
              <a href="mailto:mratha1009@gmail.com">mratha1009@gmail.com</a>
            </span>
            <span className="founder-contact-divider">|</span>
            <span>
              {t("founder.helplineLabel")}{" "}
              <a href="tel:+918917497595">8917497595</a>
            </span>
          </div>
        </div>
      </article>
    </section>
  );
}
