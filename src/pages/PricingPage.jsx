import { Link } from 'react-router-dom';
import './PricingPage.css';

const tiers = [
  {
    name: 'Starter',
    price: '$79',
    cadence: 'per month',
    description: 'Perfect for solopreneurs beginning to operationalize AI.',
    highlights: [
      '1 live AI consulting session / month',
      'Foundations AI readiness assessment',
      'Automation templates library',
      'Access to private community'
    ]
  },
  {
    name: 'Pro',
    price: '$179',
    cadence: 'per month',
    description: 'For growing teams ready to launch multi-step automations.',
    featured: true,
    highlights: [
      '3 live AI consulting sessions / month',
      'Done-with-you workflow builds',
      'Monetization roadmap & revenue dashboards',
      'Automation performance reviews'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Let’s talk',
    cadence: '',
    description: 'Custom enablement for agencies, studios, and fractional teams.',
    highlights: [
      'Dedicated automation strategist',
      'Bespoke AI workflow development',
      'Team training & documentation',
      'Integration with billing & compliance stack'
    ]
  }
];

export default function PricingPage() {
  return (
    <div className="pricing">
      <section className="section">
        <div className="container">
          <h1 className="section-title pricing__title">Pricing built for sustainable growth</h1>
          <p className="section-subtitle pricing__subtitle">
            Choose a plan aligned with your automation maturity. Every plan starts with a 7-day free trial and guided
            onboarding from our automation experts.
          </p>
          <div className="grid pricing__grid">
            {tiers.map((tier) => (
              <article key={tier.name} className={`card pricing__card${tier.featured ? ' pricing__card--featured' : ''}`}>
                <div className="pricing__header">
                  <h2>{tier.name}</h2>
                  <p>{tier.description}</p>
                  <div className="pricing__amount">
                    <span>{tier.price}</span>
                    {tier.cadence && <small>{tier.cadence}</small>}
                  </div>
                </div>
                <ul className="pricing__list">
                  {tier.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <Link to="/signup" className={`btn${tier.featured ? '' : ' btn-outline'}`}>
                  Start Free Trial
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
