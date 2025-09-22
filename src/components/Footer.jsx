import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <strong>Automation &amp; Abundance Co.</strong>
          <p>
            Energetic, efficient automation strategy for small businesses, freelancers, and creators ready for
            abundant growth.
          </p>
        </div>
        <div className="footer__links">
          <a href="mailto:hello@automationabundanceco.com">hello@automationabundanceco.com</a>
          <a href="https://automationabundanceco.com" target="_blank" rel="noreferrer">
            automationabundanceco.com
          </a>
        </div>
      </div>
      <div className="footer__bottom">© {new Date().getFullYear()} Automation &amp; Abundance Co. All rights reserved.</div>
    </footer>
  );
}
