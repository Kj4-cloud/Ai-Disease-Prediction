import './Footer.css';

const Footer = ({ offset = false }) => {
  return (
    <footer className={`footer ${offset ? 'footer--offset' : ''}`} id="main-footer">
      <div className="footer__inner">
        <div className="footer__brand-section">
          <div className="footer__brand">AegisAI</div>
          <p className="footer__copyright">
            © 2024 AegisAI Health. All rights reserved. HIPAA Compliant.
          </p>
        </div>

        <div className="footer__links">
          <a href="#" className="footer__link">Privacy Policy</a>
          <a href="#" className="footer__link">Terms of Service</a>
          <a href="#" className="footer__link">Security</a>
          <a href="#" className="footer__link">Contact Support</a>
        </div>

        <div className="footer__icons">
          <span className="material-symbols-outlined footer__icon">public</span>
          <span className="material-symbols-outlined footer__icon">verified_user</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
