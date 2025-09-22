import { useState } from 'react';
import './ContactPage.css';

export default function ContactPage() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('Thanks! We will reach out within one business day.');
    event.target.reset();
  };

  return (
    <div className="contact section">
      <div className="container contact__grid">
        <div className="contact__story">
          <h1 className="section-title">Let’s design your automation advantage</h1>
          <p>
            Automation &amp; Abundance Co. was created to empower lean teams with enterprise-grade AI strategy. Our
            consultants blend technical rigor with entrepreneurial empathy so you can move fast without breaking your
            systems.
          </p>
          <p>
            From AI readiness audits to monetization playbooks, every engagement is tailored to your north star and
            the tools you already love. Tell us about your vision and we will co-create the roadmap to get there.
          </p>
          <div className="contact__details">
            <div>
              <span>General inquiries</span>
              <a href="mailto:hello@automationabundanceco.com">hello@automationabundanceco.com</a>
            </div>
            <div>
              <span>Community</span>
              <a href="https://www.skool.com" target="_blank" rel="noreferrer">
                Join us on Skool
              </a>
            </div>
          </div>
        </div>
        <form className="card contact__form" onSubmit={handleSubmit}>
          <h2>Contact us</h2>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" placeholder="Your name" required />

          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="you@automationabundanceco.com"
            required
          />

          <label htmlFor="contact-message">How can we help?</label>
          <textarea
            id="contact-message"
            name="message"
            rows="5"
            placeholder="Share your goals, current tools, and timelines"
            required
          />

          <button type="submit" className="btn">Submit</button>
          {status && <p className="contact__status" role="status">{status}</p>}
        </form>
      </div>
    </div>
  );
}
