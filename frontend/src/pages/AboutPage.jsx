import { Heart, Trophy } from "lucide-react";

export default function AboutPage() {
  return (
    <section id="founder" className="founder-page">
      <div className="founder-heading">
        <h1>Founder&apos;s Vision</h1>
        <p>The heart and driving force behind SanaCare Foundation</p>
      </div>

      <article className="founder-card">
        <div className="founder-photo">
          <img
            src="/_DSC9745.JPG.jpeg"
            alt="Manoj Kumar Ratha"
          />
          <div className="founder-photo-label">Founder &amp; Chairman</div>
        </div>

        <div className="founder-message">
          <h2>Manoj Kumar Ratha</h2>
          <div className="founder-role">Social Activist &amp; Philanthropist</div>

          <blockquote>
            &quot;Our mission is simple: to make sure that no patient within our beloved Sanakhemundi
            block is deprived of essential medical care simply due to financial constraints or
            distance. By verifying local eligibility, We make sure that our resources reach those
            who need it most right at their doorsteps.&quot;
          </blockquote>

          <div className="founder-awards">
            <div>
              <Trophy className="founder-award-icon founder-award-gold" />
              <span>Ganjam Social Service Award 2025</span>
            </div>
            <div>
              <Heart className="founder-award-icon founder-award-heart" />
              <span>10+ Years in Community Healthcare</span>
            </div>
          </div>

          <div className="founder-contact">
            <span>Email: <a href="mailto:mratha1009@gmail.com">mratha1009@gmail.com</a></span>
            <span className="founder-contact-divider">|</span>
            <span>Helpline: <a href="tel:+918917497595">8917497595</a></span>
          </div>
        </div>
      </article>
    </section>
  );
}
