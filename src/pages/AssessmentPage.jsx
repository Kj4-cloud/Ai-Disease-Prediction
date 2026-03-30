import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './AssessmentPage.css';

const ACTIVITY_LABELS = ['Sedentary', 'Light', 'Moderate', 'Active', 'Athlete'];

const AssessmentPage = () => {
  const navigate = useNavigate();
  const [activityLevel, setActivityLevel] = useState(50);
  const [conditions, setConditions] = useState({
    hypertension: false,
    diabetes: false,
    asthma: false,
    cardiovascular: false,
  });

  const getActivityLabel = (value) => {
    const idx = Math.round((value / 100) * 4);
    return ACTIVITY_LABELS[idx];
  };

  const toggleCondition = (key) => {
    setConditions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="assess-page">
      <Navbar />

      <main className="assess-main">
        {/* Progress Bar */}
        <div className="assess-progress">
          <div className="assess-progress__header">
            <h2 className="assess-progress__label">Assessment in progress</h2>
            <span className="assess-progress__step">Step 1 of 2</span>
          </div>
          <div className="assess-progress__track">
            <div className="assess-progress__fill" />
          </div>
        </div>

        {/* Form Card */}
        <div className="assess-card" id="assessment-form-card">
          <div className="assess-card__accent" />

          <header className="assess-card__header">
            <h1 className="assess-card__title">Health &amp; Lifestyle Data</h1>
            <p className="assess-card__desc">
              Please provide accurate information for a precise risk analysis. Your data is
              protected by clinical-grade encryption.
            </p>
          </header>

          <form className="assess-form" onSubmit={handleSubmit}>
            {/* Age & BMI */}
            <div className="assess-form__row">
              <div className="assess-input-group">
                <label className="assess-input-group__label" htmlFor="assess-age">
                  Current Age
                </label>
                <input
                  className="assess-input-group__input"
                  id="assess-age"
                  type="number"
                  placeholder="e.g. 34"
                />
              </div>
              <div className="assess-input-group">
                <label className="assess-input-group__label" htmlFor="assess-bmi">
                  BMI Index
                </label>
                <input
                  className="assess-input-group__input"
                  id="assess-bmi"
                  type="text"
                  placeholder="e.g. 22.4"
                />
              </div>
            </div>

            {/* Diet Dropdown */}
            <div className="assess-input-group">
              <label className="assess-input-group__label" htmlFor="assess-diet">
                Primary Diet
              </label>
              <select className="assess-input-group__select" id="assess-diet" defaultValue="">
                <option disabled value="">Select your nutritional pattern</option>
                <option value="balanced">Balanced / Mediterranean</option>
                <option value="plant-based">Plant-Based / Vegan</option>
                <option value="keto">Ketogenic / High Protein</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="unstructured">Unstructured / Fast Food Frequent</option>
              </select>
            </div>

            {/* Activity Slider */}
            <div className="assess-slider">
              <div className="assess-slider__header">
                <label className="assess-slider__label">Activity Level</label>
                <span className="assess-slider__badge">{getActivityLabel(activityLevel)}</span>
              </div>
              <input
                className="assess-slider__input"
                type="range"
                min="0"
                max="100"
                step="1"
                value={activityLevel}
                onChange={(e) => setActivityLevel(Number(e.target.value))}
              />
              <div className="assess-slider__labels">
                {ACTIVITY_LABELS.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>

            {/* Medical History */}
            <div>
              <label className="assess-checkboxes__label">Medical History</label>
              <div className="assess-checkboxes__grid">
                {[
                  { key: 'hypertension', label: 'Hypertension' },
                  { key: 'diabetes', label: 'Type 2 Diabetes' },
                  { key: 'asthma', label: 'Asthma / Respiratory' },
                  { key: 'cardiovascular', label: 'Cardiovascular issues' },
                ].map(({ key, label }) => (
                  <label className="assess-checkbox" key={key}>
                    <input
                      className="assess-checkbox__input"
                      type="checkbox"
                      checked={conditions[key]}
                      onChange={() => toggleCondition(key)}
                    />
                    <span className="assess-checkbox__text">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div className="assess-form__submit-section">
              <button className="assess-form__submit" type="submit" id="assess-submit">
                Analyze My Risk
                <span className="material-symbols-outlined">bolt</span>
              </button>
              <p className="assess-form__disclaimer">
                By clicking &quot;Analyze My Risk&quot;, you agree to our{' '}
                <a href="#">Data Processing Agreement</a>.
              </p>
            </div>
          </form>
        </div>

        {/* Why This Matters */}
        <div className="assess-context">
          <div className="assess-context__text">
            <h3 className="assess-context__title">Why this matters</h3>
            <p className="assess-context__desc">
              Our AI engine uses federated learning to cross-reference your lifestyle data
              against 4.2 million anonymous health records. This provides you with an
              &quot;Aegis Score&quot; that predicts potential cardiovascular and metabolic
              shifts before they become clinical issues.
            </p>
            <div className="assess-context__badges">
              <div className="assess-context__badge assess-context__badge--green">
                <span className="material-symbols-outlined">verified_user</span>
                HIPAA Compliant
              </div>
              <div className="assess-context__badge assess-context__badge--blue">
                <span className="material-symbols-outlined">security</span>
                AES-256 Encrypted
              </div>
            </div>
          </div>

          <div className="assess-context__image-wrapper">
            <img
              className="assess-context__image"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE0b9YVZnNwQRH5pWiT0qoVZocw0B_xMEXfOWDB3OqPMSmCf_K-pVQx2iDAEw5cClZvbZH-4y3I3UsCk4xDZlrfap6fG5i0lYSYdVyFq7E0ETkOWmyLqlWaeNjxgcKEYEwpDwAduabiqJEo3vCAREY-JhchG-K-ZavZgPw1rOCrkVRtUkYINZ6XwApnVC1HGNaWVcZQCGIkSrfWF-YmKUvzEBCsh0--Yrauiz_7K3anqpng6yUb4nwDg8_g1SrGB5O54IXVBhAzPy7"
              alt="Modern clinical laboratory"
            />
            <div className="assess-context__expert-card">
              <p className="assess-context__expert-label">Expert Review</p>
              <p className="assess-context__expert-text">
                Data verified by the Clinical Board of Health Genetics.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AssessmentPage;
