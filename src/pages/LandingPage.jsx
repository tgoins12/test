import { Link } from 'react-router-dom';
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing">
      <section className="hero">
        <div className="container hero__content">
          <div className="hero__copy">
            <span className="hero__eyebrow">AI systems, human results</span>
            <h1>Automation &amp; Abundance – AI-Driven Solutions for Abundant Growth</h1>
            <p>
              We help founders and lean teams assess, implement, and monetize AI-powered automation so they can
              reclaim time, reduce costs, and scale with confidence.
            </p>
            <div className="hero__actions">
              <Link to="/signup" className="btn">Start Free Trial</Link>
              <Link to="/pricing" className="btn btn-outline">Explore Plans</Link>
            </div>
            <ul className="hero__points">
              <li>Personalized AI readiness roadmap in days, not months.</li>
              <li>Done-with-you workflows and automations tailored to your stack.</li>
              <li>Monetization playbooks that turn automation into new revenue streams.</li>
            </ul>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__glow" />
            <div className="hero__stat-card">
              <span className="hero__stat-label">Average time saved</span>
              <strong className="hero__stat-value">+18 hrs/week</strong>
              <span className="hero__stat-label">across active members</span>
            </div>
            <div className="hero__stat-card hero__stat-card--accent">
              <span className="hero__stat-label">Revenue unlocked</span>
              <strong className="hero__stat-value">$120k</strong>
              <span className="hero__stat-label">new recurring streams</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section landing__features" id="features">
        <div className="container">
          <h2 className="section-title">Grow faster with Automation &amp; Abundance Co.</h2>
          <p className="section-subtitle">
            Three pillars deliver clarity, implementation, and momentum so every hour invested returns measurable
            value.
          </p>
          <div className="grid landing__feature-grid">
            <article className="card landing__feature">
              <div className="landing__feature-icon" aria-hidden="true">
                <svg width="36" height="36" viewBox="0 0 36 36" role="img" aria-hidden="true">
                  <path
                    d="M18 3L4.5 10.5V25.5L18 33L31.5 25.5V10.5L18 3Z"
                    fill="#0B3D91"
                    opacity="0.12"
                  />
                  <path
                    d="M18 9L10.5 13.2V22.8L18 27L25.5 22.8V13.2L18 9Z"
                    stroke="#0B3D91"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M18 15V21"
                    stroke="#2CB7A7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>AI Readiness Assessment</h3>
              <p>
                Audit your processes, tech stack, and data hygiene to identify automation quick wins and long-term
                AI opportunities.
              </p>
            </article>
            <article className="card landing__feature">
              <div className="landing__feature-icon" aria-hidden="true">
                <svg width="36" height="36" viewBox="0 0 36 36" role="img" aria-hidden="true">
                  <path
                    d="M6 12H30"
                    stroke="#0B3D91"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10 18H26"
                    stroke="#2CB7A7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 24H22"
                    stroke="#0B3D91"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <rect
                    x="6"
                    y="6"
                    width="24"
                    height="24"
                    rx="6"
                    stroke="#0B3D91"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h3>Workflow Automation</h3>
              <p>
                Build automations across marketing, sales, finance, and fulfillment with expert guides and no-code
                templates.
              </p>
            </article>
            <article className="card landing__feature">
              <div className="landing__feature-icon" aria-hidden="true">
                <svg width="36" height="36" viewBox="0 0 36 36" role="img" aria-hidden="true">
                  <path
                    d="M18 9L27 13.5L18 18L9 13.5L18 9Z"
                    fill="#2CB7A7"
                    opacity="0.2"
                  />
                  <path
                    d="M18 9L27 13.5L18 18L9 13.5L18 9Z"
                    stroke="#0B3D91"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 22.5L18 27L27 22.5"
                    stroke="#0B3D91"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>Monetization Strategy</h3>
              <p>
                Package automation expertise into new offers, retainers, or digital products with proven monetization
                blueprints.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section landing__testimonials" id="testimonials">
        <div className="container">
          <h2 className="section-title">Trusted by founders &amp; fractional teams</h2>
          <div className="grid landing__testimonial-grid">
            <figure className="card landing__testimonial">
              <blockquote>
                “Automation &amp; Abundance Co. helped me cut admin time by 60% and reinvest it into higher-ticket client
                work. The playbooks are plug-and-play.”
              </blockquote>
              <figcaption>Jordan M. — Fractional COO</figcaption>
            </figure>
            <figure className="card landing__testimonial">
              <blockquote>
                “Our first AI readiness sprint surfaced three immediate automations that saved $3,000/month. We saw ROI
                before the pilot ended.”
              </blockquote>
              <figcaption>Priya S. — Agency Founder</figcaption>
            </figure>
            <figure className="card landing__testimonial">
              <blockquote>
                “The team made monetizing automation services simple. We launched a new offer in two weeks and added a
                recurring revenue stream.”
              </blockquote>
              <figcaption>Chris L. — Marketing Strategist</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section landing__cta" aria-labelledby="cta-heading">
        <div className="container landing__cta-card">
          <div>
            <h2 id="cta-heading">Ready to build your automation advantage?</h2>
            <p>
              Plans start with a free 7-day guided trial so you can experience the framework before committing. Explore
              pricing or jump straight into your trial today.
            </p>
          </div>
          <div className="landing__cta-actions">
            <Link to="/pricing" className="btn btn-outline">View Pricing</Link>
            <Link to="/signup" className="btn">Start Free Trial</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
