import { Link } from 'react-router-dom';
import './DashboardPage.css';

const sidebarLinks = [
  { label: 'AI Readiness Assessment', to: '#' },
  { label: 'Automation Hub', to: '#' },
  { label: 'Resources Library', to: '#' },
  { label: 'Community (Skool)', to: 'https://www.skool.com', external: true },
  { label: 'Billing', to: '#' }
];

const quickStats = [
  { label: 'Automations launched', value: '4', trend: '+2 this month' },
  { label: 'Hours saved', value: '72', trend: '+18 vs last month' },
  { label: 'Revenue unlocked', value: '$8.4k', trend: '+$2.4k from new offers' }
];

export default function DashboardPage() {
  return (
    <div className="dashboard">
      <aside className="dashboard__sidebar" aria-label="Dashboard navigation">
        <div className="dashboard__brand">Automation &amp; Abundance</div>
        <nav className="dashboard__nav">
          {sidebarLinks.map((link) =>
            link.external ? (
              <a key={link.label} href={link.to} className="dashboard__nav-link" target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ) : (
              <button key={link.label} type="button" className="dashboard__nav-link">
                {link.label}
              </button>
            )
          )}
        </nav>
        <Link to="/pricing" className="dashboard__upgrade">
          Upgrade plan
        </Link>
      </aside>
      <main className="dashboard__main">
        <header className="dashboard__header">
          <div>
            <h1>Welcome back!</h1>
            <p>Here is a snapshot of your automation momentum.</p>
          </div>
          <Link to="/" className="btn btn-outline">
            View public site
          </Link>
        </header>

        <section className="dashboard__section" aria-label="Quick statistics">
          <div className="dashboard__stats">
            {quickStats.map((stat) => (
              <article key={stat.label} className="dashboard__stat card">
                <span className="dashboard__stat-label">{stat.label}</span>
                <strong className="dashboard__stat-value">{stat.value}</strong>
                <span className="dashboard__stat-trend">{stat.trend}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="dashboard__section dashboard__assessment">
          <div className="card dashboard__assessment-card">
            <div>
              <h2>Kick off a new AI Readiness Assessment</h2>
              <p>
                Walk through a guided questionnaire to evaluate departments, data hygiene, and automation potential.
                Invite teammates and receive a prioritized roadmap instantly.
              </p>
            </div>
            <button type="button" className="btn">Start assessment</button>
          </div>
        </section>

        <section className="dashboard__section dashboard__coming-soon">
          <h2>Coming soon</h2>
          <div className="dashboard__coming-grid">
            <article className="card dashboard__coming">
              <h3>AI Chatbot Strategist</h3>
              <p>
                Deploy a GPT-powered copilot trained on your SOPs to answer team questions and draft automation briefs
                instantly.
              </p>
              <span className="dashboard__badge">Beta soon</span>
            </article>
            <article className="card dashboard__coming">
              <h3>Progress Tracker</h3>
              <p>
                Monitor automation milestones, revenue impact, and adoption metrics across teams with a visual tracker.
              </p>
              <span className="dashboard__badge">In design</span>
            </article>
            <article className="card dashboard__coming">
              <h3>Automation Marketplace</h3>
              <p>
                Share or monetize your proven automations with the community marketplace, complete with Stripe payouts.
              </p>
              <span className="dashboard__badge">Waitlist</span>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
