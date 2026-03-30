import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './DashboardPage.css';

const DashboardPage = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <Navbar />

      {/* Sidebar */}
      <aside className="sidebar" id="dashboard-sidebar">
        <div className="sidebar__welcome">
          <h3 className="sidebar__welcome-title">Welcome back</h3>
          <p className="sidebar__welcome-status">Health Status: Optimal</p>
        </div>

        <nav className="sidebar__nav">
          <a href="#" className="sidebar__link">
            <span className="material-symbols-outlined">person</span>
            <span>Health Profile</span>
          </a>
          <a href="#" className="sidebar__link sidebar__link--active">
            <span className="material-symbols-outlined filled">analytics</span>
            <span>Risk Analysis</span>
          </a>
          <a href="#" className="sidebar__link">
            <span className="material-symbols-outlined">notifications</span>
            <span>Notifications</span>
          </a>
          <a href="#" className="sidebar__link">
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </a>
        </nav>

        <button
          className="sidebar__cta"
          id="sidebar-new-assessment"
          onClick={() => navigate('/assess')}
        >
          <span className="material-symbols-outlined">add</span>
          New Assessment
        </button>
      </aside>

      {/* Main Content */}
      <main className="dash-main">
        <div className="dash-main__inner">
          {/* Alert */}
          <div className="dash-alert" id="dash-alert">
            <span className="material-symbols-outlined dash-alert__icon filled">warning</span>
            <div>
              <h4 className="dash-alert__title">Attention Required</h4>
              <p className="dash-alert__desc">
                Your recent blood pressure readings indicate a potential risk increase.
                Please review the analysis below.
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="dash-stats">
            {/* Risk Score Card */}
            <div className="dash-risk-card" id="risk-score-card">
              <h2 className="dash-risk-card__title">Your Health Risk Score</h2>
              <p className="dash-risk-card__desc">
                Aggregated data analysis from 12 health vectors including genetics,
                lifestyle, and clinical records.
              </p>

              <div className="dash-risk-card__body">
                {/* Circular Progress */}
                <div className="dash-score-ring">
                  <svg className="dash-score-ring__svg" viewBox="0 0 192 192">
                    <circle
                      className="dash-score-ring__track"
                      cx="96"
                      cy="96"
                      r="88"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="16"
                    />
                    <circle
                      className="dash-score-ring__fill"
                      cx="96"
                      cy="96"
                      r="88"
                      fill="transparent"
                      stroke="url(#dashGradient)"
                      strokeWidth="16"
                      strokeDasharray="552.92"
                      strokeDashoffset="380"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="dashGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0052d1" />
                        <stop offset="100%" stopColor="#156aff" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="dash-score-ring__value">
                    <span className="dash-score-ring__number">32</span>
                    <span className="dash-score-ring__label">LOW RISK</span>
                  </div>
                </div>

                {/* Risk Bars */}
                <div className="dash-risk-bars">
                  <div>
                    <div className="dash-risk-bar__header">
                      <span className="dash-risk-bar__name">Cardiovascular</span>
                      <span className="dash-risk-bar__value dash-risk-bar__value--green">
                        12% (Low)
                      </span>
                    </div>
                    <div className="dash-risk-bar__track">
                      <div
                        className="dash-risk-bar__fill dash-risk-bar__fill--green"
                        style={{ width: '12%' }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="dash-risk-bar__header">
                      <span className="dash-risk-bar__name">Type 2 Diabetes</span>
                      <span className="dash-risk-bar__value dash-risk-bar__value--purple">
                        45% (Med)
                      </span>
                    </div>
                    <div className="dash-risk-bar__track">
                      <div
                        className="dash-risk-bar__fill dash-risk-bar__fill--purple"
                        style={{ width: '45%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Cards */}
            <div className="dash-secondary-cards">
              <div className="dash-data-card dash-data-card--green">
                <div className="dash-data-card__header">
                  <span className="dash-data-card__label">Daily Activity</span>
                  <span className="material-symbols-outlined dash-data-card__icon--green">
                    directions_run
                  </span>
                </div>
                <h3 className="dash-data-card__value">8,432</h3>
                <p className="dash-data-card__meta">
                  Steps today.{' '}
                  <span className="dash-data-card__highlight">+12% vs avg</span>
                </p>
              </div>

              <div className="dash-data-card dash-data-card--blue">
                <div className="dash-data-card__header">
                  <span className="dash-data-card__label">Sleep Quality</span>
                  <span className="material-symbols-outlined dash-data-card__icon--blue filled">
                    bedtime
                  </span>
                </div>
                <h3 className="dash-data-card__value">7h 20m</h3>
                <p className="dash-data-card__meta">Consistent schedule maintained.</p>
              </div>
            </div>
          </div>

          {/* AI Risk Insights */}
          <section>
            <div className="dash-section-header">
              <h3 className="dash-section-header__title">AI Risk Insights</h3>
              <div className="dash-section-header__line" />
            </div>

            <div className="dash-insights-grid">
              <div className="dash-insight-card">
                <div className="dash-insight-card__icon-wrap dash-insight-card__icon-wrap--blue">
                  <span className="material-symbols-outlined">monitor_weight</span>
                </div>
                <h4 className="dash-insight-card__title">High BMI identified</h4>
                <p className="dash-insight-card__desc">
                  Your current BMI of 29.4 is classified as overweight. This contributes to
                  a 15% increase in metabolic syndrome risk.
                </p>
                <span className="dash-insight-card__link">
                  Learn more{' '}
                  <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>
                    arrow_forward
                  </span>
                </span>
              </div>

              <div className="dash-insight-card">
                <div className="dash-insight-card__icon-wrap dash-insight-card__icon-wrap--red">
                  <span className="material-symbols-outlined">history</span>
                </div>
                <h4 className="dash-insight-card__title">Low physical activity</h4>
                <p className="dash-insight-card__desc">
                  Detected a significant drop in aerobic activity over the last 14 days.
                  Sustained inactivity increases cardiovascular risk factors.
                </p>
                <span className="dash-insight-card__link">
                  View History{' '}
                  <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>
                    arrow_forward
                  </span>
                </span>
              </div>

              <div className="dash-glucose-card">
                <h4 className="dash-glucose-card__title">Glucose Stability</h4>
                <div className="dash-glucose-card__visual">
                  <img
                    className="dash-glucose-card__img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcFkJdeMyRL-WHPhIz8_RnGOlaeXAtGbHR9owObaK-mmiiXkPuPWyVTpPi2dMpXvOLVd46tlNQO6eB1mcvNQfZazbEZAwRFL_YY6nd_9vqR5dpEO5B0llm01BKU3XiZoktiVRpVFb5oFN1a3zm_t4PhZCA_tNGgqa8Otzul8Ss26bY4nbsn5ouo3-5xJWz2cHND9L_cUHUpc7POni8I7pTJv_hEhuWPDn5Vkmmdx-agTyubR-WQbGLHcP83jEJFmAOSMAkvUZm3QYM"
                    alt="Medical data visualization"
                  />
                  <div className="dash-glucose-card__info">
                    <span className="dash-glucose-card__status">Normal Range</span>
                    <p className="dash-glucose-card__time">Last check 2 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Clinical Recommendations */}
          <section>
            <div className="dash-section-header">
              <h3 className="dash-section-header__title">Clinical Recommendations</h3>
              <div className="dash-section-header__line" />
            </div>

            <div className="dash-recs-grid">
              {/* Nutrition */}
              <div className="dash-rec-card">
                <div className="dash-rec-card__image-wrapper">
                  <img
                    className="dash-rec-card__image"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN2ZRxVwsdkYFY8yeBEChzc1rv6uXZwMRJc_nba2Jd8bp9kBGswutY28R-IzFYxRX-cXk41wl1CFv_n0MpjXfYxJn2y6VyjOQcypvsl59cuX5k1pzyxuoVlNGc9h6AC2CwvKBppRYFFInFZlW3HvHoEGYwni2o_Wc6DAqibjxn1JTxYM9kOHWIzzREfCk1jW3lfcbnkX-SmZO7rws5WRQo3D8lxsmiORqayL41dlXmg2XXrCEDjvp_JfVshS3MVKJLr6vu9-URFwWf"
                    alt="Fresh vegetables"
                  />
                  <div className="dash-rec-card__tag dash-rec-card__tag--blue">Nutrition</div>
                </div>
                <div className="dash-rec-card__body">
                  <h5 className="dash-rec-card__title">Mediterranean Focus</h5>
                  <p className="dash-rec-card__desc">
                    Increase intake of leafy greens and healthy fats (olive oil, walnuts) to
                    help manage cholesterol levels.
                  </p>
                  <button className="dash-rec-card__btn">Generate Meal Plan</button>
                </div>
              </div>

              {/* Fitness */}
              <div className="dash-rec-card">
                <div className="dash-rec-card__image-wrapper">
                  <img
                    className="dash-rec-card__image"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO1DmQuWe4kRvXCsHKWp0bG0V0Fx0N51QBGuczvTF6Xy-cd8lvIq7RgYnibZgVdEgQpXB1QA6a34IQ4z5pYdU6YtTkzilp-UZowO9knEBLNubS2rsVcsRGsh7eAHx5Lolh60BonR7jGnq4c52viApcxG86i5YHdyach_exCKGlJ0btSNmrrOVJenRb7KlO3JnBFUzenrZvp8DjK9ZOJ443zN8FDi_TGwdsTd2PZFeLfEHyWB5xoSVniUhNWSpjjfzO9pXjkRlPN671"
                    alt="Person exercising"
                  />
                  <div className="dash-rec-card__tag dash-rec-card__tag--green">Fitness</div>
                </div>
                <div className="dash-rec-card__body">
                  <h5 className="dash-rec-card__title">HIIT Routine (20m)</h5>
                  <p className="dash-rec-card__desc">
                    3 sessions per week of short-burst high intensity exercise to improve VO2
                    max and insulin sensitivity.
                  </p>
                  <button className="dash-rec-card__btn">Start Session</button>
                </div>
              </div>

              {/* Mindfulness */}
              <div className="dash-rec-card">
                <div className="dash-rec-card__image-wrapper">
                  <img
                    className="dash-rec-card__image"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRERWYh6jXHgdsjkMlEhlrBGwB1_R8EkI_4DkmZtSkk4fqqlXOzxvQ6Zp1JuaYAemV4EhAyqG1Ot7iS9WUsbOulFMDMbB6UQJk-ewnvHsBl7ej_OKpw2ZeBC8AdUiYO7KkoXGB6X8FrJhPym1R1dMzSEi0TwEKqxVaDlGl5uVT0QPBmCArBfTV5XGTAzxw9-qGjbyQ9Rjb5m1T83c5iayIfQfYvHGF0WyyajzT7gR5G3HuvPtYIXNUtMMj5Gw4a2gsvgsBm0usXwT2"
                    alt="Serene morning landscape"
                  />
                  <div className="dash-rec-card__tag dash-rec-card__tag--purple">Mindfulness</div>
                </div>
                <div className="dash-rec-card__body">
                  <h5 className="dash-rec-card__title">Cortisol Management</h5>
                  <p className="dash-rec-card__desc">
                    Integrated breathing exercises once daily can help lower blood pressure
                    and chronic inflammation markers.
                  </p>
                  <button className="dash-rec-card__btn">Guided Session</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer offset />
    </div>
  );
};

export default DashboardPage;
