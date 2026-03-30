import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero" id="hero-section">
          <div className="hero__grid">
            <div className="hero__content">
              <span className="hero__badge">AI-POWERED DIAGNOSTICS</span>
              <h1 className="hero__title">
                Predict Health{' '}
                <span className="hero__title-accent">Risks Early</span> with AI
              </h1>
              <p className="hero__subtitle">
                Harness the predictive power of clinical-grade artificial intelligence to
                identify potential health risks before they become symptoms. Your proactive
                journey starts here.
              </p>
              <div className="hero__actions">
                <button
                  className="hero__btn-primary"
                  id="hero-check-risk"
                  onClick={() => navigate('/assess')}
                >
                  Check Your Risk
                </button>
                <button className="hero__btn-secondary" id="hero-how-it-works">
                  How it works
                </button>
              </div>
            </div>

            <div className="hero__visual">
              <div className="hero__glow-1" />
              <div className="hero__glow-2" />
              <div className="hero__image-wrapper">
                <img
                  className="hero__image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd5BBqj11pJ7YtisM5aep51c_0Ea2tb2_twQbX1bMnU-EuRNUck-t9slWG_8b0aZRiPivX9VXBAjgAIm2Rba8kP5LuDqU61g30rABKejVDmlEjjITvhm1BicIB0uHtF7Xq5pAWQdi7LQ0EeeeKjYeI7sbWZxVo7WN0n3XJtRrmhefcMKOnCWHHOb-H6hpLpFA69VfBz2cwBAle4SNhgHA2F67QLf6bR1-bbk93Amf0nLqzdEPwsWm8obMh4-IxBBJEwLY8YkU9k_bE"
                  alt="Modern high-tech medical laboratory with digital DNA interfaces"
                />
                <div className="hero__image-overlay" />
              </div>

              {/* Floating Data Card */}
              <div className="hero__float-card">
                <div className="hero__float-card-header">
                  <span className="material-symbols-outlined hero__float-card-icon">
                    analytics
                  </span>
                  <div>
                    <p className="hero__float-card-label">Real-time Analysis</p>
                    <p className="hero__float-card-value">99.4% Accuracy</p>
                  </div>
                </div>
                <p className="hero__float-card-desc">
                  AI models verified across 2M+ clinical data points for maximum reliability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="features" id="features-section">
          <div className="features__inner">
            <div className="features__header">
              <h2 className="features__title">The Clinical Sanctuary</h2>
              <p className="features__subtitle">
                A frictionless narrative for your health monitoring, designed for cognitive
                ease and professional precision.
              </p>
            </div>

            <div className="features__grid">
              {/* Card 1 */}
              <div className="feature-card feature-card--green">
                <div className="feature-card__icon-wrap feature-card__icon-wrap--blue">
                  <span className="material-symbols-outlined feature-card__icon feature-card__icon--blue">
                    psychology
                  </span>
                </div>
                <h3 className="feature-card__title">AI Insights</h3>
                <p className="feature-card__desc">
                  Deep neural networks scan for subtle biomarkers and patterns often missed
                  by conventional diagnostics.
                </p>
                <div className="feature-card__link feature-card__link--blue">
                  Learn about our AI
                  <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>
                    arrow_forward
                  </span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="feature-card feature-card--purple">
                <div className="feature-card__icon-wrap feature-card__icon-wrap--purple">
                  <span className="material-symbols-outlined feature-card__icon feature-card__icon--purple">
                    medication
                  </span>
                </div>
                <h3 className="feature-card__title">Personalized Recommendations</h3>
                <p className="feature-card__desc">
                  Tailored action plans based on your unique genetic markers, lifestyle data,
                  and current health status.
                </p>
                <div className="feature-card__link feature-card__link--purple">
                  View sample plan
                  <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>
                    arrow_forward
                  </span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="feature-card feature-card--red">
                <div className="feature-card__icon-wrap feature-card__icon-wrap--red">
                  <span className="material-symbols-outlined feature-card__icon feature-card__icon--red">
                    notifications_active
                  </span>
                </div>
                <h3 className="feature-card__title">Real-time Alerts</h3>
                <p className="feature-card__desc">
                  Instant notifications sent to you and your selected healthcare providers if
                  critical deviations are detected.
                </p>
                <div className="feature-card__link feature-card__link--red">
                  Setup alerts
                  <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats" id="stats-section">
          <div className="stats__grid">
            <div className="stats__chart-wrapper" style={{ order: 2 }}>
              <div className="stats__chart-outer">
                <div className="stats__chart-inner">
                  <div className="stats__chart-header">
                    <h4 className="stats__chart-title">Health Index Trend</h4>
                    <span className="stats__chart-trend">
                      <span className="material-symbols-outlined" style={{ fontSize: '0.75rem' }}>
                        trending_up
                      </span>
                      +12%
                    </span>
                  </div>
                  <div className="stats__chart-bars">
                    <div className="stats__bar" style={{ height: '40%' }} />
                    <div className="stats__bar" style={{ height: '55%' }} />
                    <div className="stats__bar" style={{ height: '45%' }} />
                    <div className="stats__bar" style={{ height: '70%' }} />
                    <div className="stats__bar" style={{ height: '60%' }} />
                    <div className="stats__bar" style={{ height: '85%' }} />
                    <div className="stats__bar stats__bar--accent" style={{ height: '95%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div style={{ order: 1 }}>
              <h2 className="stats__content-title">
                Data Integrity You Can{' '}
                <span className="stats__content-title-accent">Trust</span>
              </h2>
              <p className="stats__content-desc">
                Our platform adheres to the highest medical standards, ensuring your
                sensitive information remains encrypted and anonymous while providing
                life-saving insights.
              </p>
              <div className="stats__trust-list">
                <div className="stats__trust-item">
                  <div className="stats__trust-icon-wrap">
                    <span className="material-symbols-outlined stats__trust-icon">shield</span>
                  </div>
                  <div>
                    <h5 className="stats__trust-title">HIPAA Compliant Infrastructure</h5>
                    <p className="stats__trust-desc">
                      Enterprise-grade security for patient data protection.
                    </p>
                  </div>
                </div>
                <div className="stats__trust-item">
                  <div className="stats__trust-icon-wrap">
                    <span className="material-symbols-outlined stats__trust-icon">verified</span>
                  </div>
                  <div>
                    <h5 className="stats__trust-title">Clinically Validated</h5>
                    <p className="stats__trust-desc">
                      Validated in collaboration with top-tier research hospitals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta" id="cta-section">
          <div className="cta__card">
            <div className="cta__bg-circle cta__bg-circle--top" />
            <div className="cta__bg-circle cta__bg-circle--bottom" />
            <div className="cta__content">
              <h2 className="cta__title">
                Take control of your health future today.
              </h2>
              <p className="cta__desc">
                Join over 150,000 proactive individuals using AegisAI to safeguard their
                wellness.
              </p>
              <button
                className="cta__btn"
                id="cta-start-assessment"
                onClick={() => navigate('/assess')}
              >
                Start Free Risk Assessment
              </button>
              <p className="cta__note">No credit card required • Secure & Private</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
