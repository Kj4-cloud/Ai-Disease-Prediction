import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      {/* Background Decoration */}
      <div className="login-page__bg-decor">
        <div className="login-page__bg-decor-inner" />
      </div>

      <main className="login-page__main">
        <div className="login-page__container">
          {/* Branding */}
          <div className="login-page__branding">
            <div className="login-page__logo">
              <span className="material-symbols-outlined login-page__logo-icon filled">
                security
              </span>
              <h1 className="login-page__logo-text">AegisAI</h1>
            </div>
            <h2 className="login-page__welcome">Welcome back</h2>
            <p className="login-page__desc">
              Access your clinical sanctuary. Secured by HIPAA-compliant encryption.
            </p>
          </div>

          {/* Login Card */}
          <div className="login-card" id="login-card">
            <div className="login-card__accent-bar" />

            <form className="login-card__form" onSubmit={handleSubmit}>
              {/* Email */}
              <div className="login-input-group">
                <label className="login-input-group__label" htmlFor="login-email">
                  Email Address
                </label>
                <div className="login-input-group__field">
                  <span className="material-symbols-outlined login-input-group__icon">mail</span>
                  <input
                    className="login-input-group__input"
                    id="login-email"
                    type="email"
                    placeholder="doctor@clinic.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="login-input-group">
                <div className="login-input-group__label-row">
                  <label className="login-input-group__label" htmlFor="login-password">
                    Password
                  </label>
                  <a href="#" className="login-input-group__forgot">Forgot password?</a>
                </div>
                <div className="login-input-group__field">
                  <span className="material-symbols-outlined login-input-group__icon">lock</span>
                  <input
                    className="login-input-group__input"
                    id="login-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Remember */}
              <div className="login-remember">
                <input
                  className="login-remember__checkbox"
                  type="checkbox"
                  id="login-remember"
                />
                <label className="login-remember__label" htmlFor="login-remember">
                  Remember this device for 30 days
                </label>
              </div>

              {/* Submit */}
              <button className="login-card__submit" type="submit" id="login-submit">
                Sign In
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>

            {/* Divider */}
            <div className="login-card__divider">
              <div className="login-card__divider-line" />
              <span className="login-card__divider-text">or continue with</span>
              <div className="login-card__divider-line" />
            </div>

            {/* Social Logins */}
            <div className="login-card__socials">
              <button className="login-social-btn" id="login-google">
                <img
                  className="login-social-btn__img"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuApbuteTdmlRSM2AuzHCLdatRZf2_aponB9rFmtjrUBxEWhd1yDcMmBeAu0iYv1CLCwQZ8CkzozGFKNUiTmUHQf7CRwgEHnZJLeXYaScWxgR98PGCXUsJZZPLjX0WdQG8cHLwkCbTfBdCHemr1PQPY9yOs9EjagPTe7a-RCbqDnb4UA2IlZSLTxLVCih0HttzufivjWRhP7Ej4aAvtyZ8Kdap-jZrFf4iY7Gt7W1uxLT8YLRvDyLJ0d-wsLWI4LUUXD9uJ7S6PAvojG"
                  alt="Google"
                />
                Google
              </button>
              <button className="login-social-btn" id="login-apple">
                <img
                  className="login-social-btn__img"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVky8xHmeaHD-YL8oYxHe3-p5kp7KEHNXkIgnPsyiuILrbAGIGHWVDVIgEVsX6JlJv8hLOWC51UPh0sC_jpk4r8WP2rHz0LohIvJCC9abnDEQFKpviGy3o98XY8-g4wszcNUl2Blu_4_CxEWN4-jYa6pZQsWrnkDAMUXkrPhqUmITPozTGvDldGKJ7XzF0G1UHVAz1yDi7coRdtY7IeJNuHtCIMgJvTVDOUoNtf36yV3meQ5gRnbgaU-AdK4imtzQOr3uZ_QpQuia4"
                  alt="Apple"
                />
                Apple
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="login-page__trust">
            <div className="login-trust-badge">
              <span className="material-symbols-outlined login-trust-badge__icon--green filled">
                verified_user
              </span>
              <span className="login-trust-badge__text">HIPAA COMPLIANT</span>
            </div>
            <div className="login-trust-badge">
              <span className="material-symbols-outlined login-trust-badge__icon--blue filled">
                encrypted
              </span>
              <span className="login-trust-badge__text">AES-256 ENCRYPTED</span>
            </div>
            <div className="login-trust-badge">
              <span className="material-symbols-outlined login-trust-badge__icon--purple filled">
                health_and_safety
              </span>
              <span className="login-trust-badge__text">SOC2 TYPE II</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="login-footer">
        <div className="login-footer__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <span className="login-footer__brand">AegisAI</span>
            <p className="login-footer__copy">
              © 2024 AegisAI Health. All rights reserved. HIPAA Compliant.
            </p>
          </div>
          <div className="login-footer__links">
            <a href="#" className="login-footer__link">Privacy Policy</a>
            <a href="#" className="login-footer__link">Terms of Service</a>
            <a href="#" className="login-footer__link">Security</a>
            <a href="#" className="login-footer__link">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;
