import React, { useState } from 'react'
import './Register.css'
import ProgressBar from './ProgressBar'

interface RegisterProps {
  onNavigateToLogin: () => void
}

const Register: React.FC<RegisterProps> = ({ onNavigateToLogin }) => {
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [selectedUserType, setSelectedUserType] = useState<string[]>([])
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [showAgreementModal, setShowAgreementModal] = useState(false)
  const [hasAgreed, setHasAgreed] = useState(false)

  const totalSteps = 5

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const toggleUserType = (type: string) => {
    setSelectedUserType(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    )
  }

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev =>
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    )
  }

  const genres = ['Pop', 'Rock', 'Acoustic', 'Jazz', 'EDM', 'Hip Hop', 'R&B', 'Classical', 'Country', 'Folk']

  return (
    <div className="register-page">

      <main className="register-grid">
        <section className="register-left">
          <div className="illustration" aria-hidden>
            <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0" stopColor="#ffe0c7" />
                  <stop offset="1" stopColor="#ffd6e0" />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#g1)" rx="6" />
              <g transform="translate(60,30) scale(0.9)">
                <ellipse cx="220" cy="220" rx="90" ry="100" fill="#f2b48d" />
                <rect x="150" y="60" width="140" height="260" rx="20" fill="#e6a16b" />
                <rect x="185" y="40" width="80" height="20" rx="6" fill="#d48b53" />
                <rect x="190" y="30" width="70" height="10" rx="4" fill="#b2673a" />
                <path d="M70 260 C 110 220, 160 220, 200 260" stroke="#8b5a38" strokeWidth="8" fill="none" strokeLinecap="round" />
              </g>
            </svg>
          </div>

          <h2 className="register-left-title">Join the community of music lovers</h2>
          <p className="register-left-desc">Connect with musicians, venues, and studios. Discover local talent and events.</p>
        </section>

        <section className="register-right">
          <ProgressBar currentStep={step} totalSteps={totalSteps} />

          {/* Step 1: Create Account */}
          {step === 1 && (
            <div className="step-content">
              <h1 className="step-title">Create your account</h1>

              <label className="field">
                <span className="label">Email</span>
                <input className="input" type="email" placeholder="Enter your email" />
              </label>

              <label className="field">
                <span className="label">Password</span>
                <div className="password-row">
                  <input
                    className="input"
                    placeholder="Enter your password"
                    type={showPassword ? 'text' : 'password'}
                  />
                  <button
                    type="button"
                    className="eye"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </label>

              <label className="field">
                <span className="label">Confirm Password</span>
                <div className="password-row">
                  <input
                    className="input"
                    placeholder="Confirm your password"
                    type={showConfirmPassword ? 'text' : 'password'}
                  />
                  <button
                    type="button"
                    className="eye"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </label>

              <p className="terms-text">
                By signing up, you agree to our <a onClick={() => setShowAgreementModal(true)} style={{ cursor: 'pointer' }}>privacy policy</a> and <a onClick={() => setShowAgreementModal(true)} style={{ cursor: 'pointer' }}>terms of service</a>
              </p>

              <button className="cta-btn" onClick={handleNext}>Next</button>

              <p className="login-link">Already have an account? <a onClick={onNavigateToLogin} style={{ cursor: 'pointer' }}>Login</a></p>
            </div>
          )}

          {/* Step 2: User Type */}
          {step === 2 && (
            <div className="step-content">
              <h1 className="step-title">Who are you in the local music scene?</h1>

              <div className="checkbox-group">
                <label className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={selectedUserType.includes('Musician')}
                    onChange={() => toggleUserType('Musician')}
                  />
                  <span>Musician</span>
                </label>

                <label className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={selectedUserType.includes('Venue Owner')}
                    onChange={() => toggleUserType('Venue Owner')}
                  />
                  <span>Venue Owner</span>
                </label>

                <label className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={selectedUserType.includes('Studio Owner')}
                    onChange={() => toggleUserType('Studio Owner')}
                  />
                  <span>Studio Owner</span>
                </label>
              </div>

              <div className="button-group">
                <button className="btn-secondary" onClick={handleBack}>Back</button>
                <button className="cta-btn" onClick={handleNext}>Next</button>
              </div>
            </div>
          )}

          {/* Step 3: Genres */}
          {step === 3 && (
            <div className="step-content">
              <h1 className="step-title">What genres do you play?</h1>

              <div className="search-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input type="text" placeholder="Search for genres" />
              </div>

              <div className="genre-tags">
                {genres.map(genre => (
                  <button
                    key={genre}
                    className={`genre-tag ${selectedGenres.includes(genre) ? 'selected' : ''}`}
                    onClick={() => toggleGenre(genre)}
                  >
                    {genre}
                  </button>
                ))}
              </div>

              <div className="button-group">
                <button className="btn-secondary" onClick={handleBack}>Back</button>
                <button className="cta-btn" onClick={handleNext}>Next</button>
              </div>
            </div>
          )}

          {/* Step 4: Upload ID */}
          {step === 4 && (
            <div className="step-content">
              <h1 className="step-title">Verify your identity</h1>

              <p className="step-description">
                To ensure the safety and security of our community, we require all users to verify their identity. 
                Please upload a clear image of your identification document.
              </p>

              <label className="upload-label">Upload ID</label>

              <div className="upload-area">
                <div className="upload-content">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <p className="upload-text">Drag and drop or browse</p>
                  <p className="upload-hint">Supported formats: JPG, PNG, PDF. Max size: 5MB</p>
                  <button className="browse-btn">Browse Files</button>
                </div>
              </div>

              <div className="button-group">
                <button className="btn-secondary" onClick={handleBack}>Back</button>
                <button className="cta-btn" onClick={handleNext}>Next</button>
              </div>
            </div>
          )}

          {/* Step 5: Face Verification */}
          {step === 5 && (
            <div className="step-content">
              <h1 className="step-title">Verify your face</h1>

              <p className="step-description">
                Position your face within the oval guide and follow the on-screen instructions. 
                Ensure your face is well-lit and clearly visible.
              </p>

              <label className="upload-label">Face ID Verification</label>

              <div className="face-verification">
                <div className="camera-preview">
                  <svg width="200" height="200" viewBox="0 0 200 200">
                    <ellipse cx="100" cy="100" rx="60" ry="80" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="5,5" />
                    <circle cx="75" cy="90" r="8" fill="#fff" />
                    <circle cx="125" cy="90" r="8" fill="#fff" />
                    <path d="M 70 120 Q 100 135 130 120" stroke="#fff" strokeWidth="2" fill="none" />
                  </svg>
                </div>
              </div>

              <div className="camera-actions">
                <button className="capture-btn">Capture</button>
                <button className="retake-btn">Retake</button>
              </div>

              <div className="button-group">
                <button className="btn-secondary" onClick={handleBack}>Back</button>
                <button className="cta-btn" onClick={() => setShowAgreementModal(true)}>Finish</button>
              </div>
            </div>
          )}
        </section>
      </main>

      {showAgreementModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal">
            <header className="modal-header">
              <h3>Privacy Policy & Terms of Service</h3>
            </header>

            <div className="modal-body">
              <p>
                Welcome to Musika Lokal. Before creating your account, please review and accept our Privacy Policy and Terms of Service.
              </p>

              <div className="policy-scroll">
                <h4>Privacy Policy (summary)</h4>
                <p>
                  We collect basic account and profile information (email, display name, profile images) to provide the service. We
                  may process verification documents to confirm identity. We retain data to provide the service and comply with legal
                  obligations. We never sell your personal data to third parties. For data deletion requests, contact support.
                </p>

                <h4>Terms of Service (summary)</h4>
                <p>
                  By using Musika Lokal you agree to follow community guidelines, provide accurate information, and not use the
                  platform for unlawful activity. Violation of the rules may result in suspension. Musika Lokal provides the service
                  "as-is" and limits liability as detailed in the full terms.
                </p>
              </div>

              <label className="modal-checkbox">
                <input type="checkbox" checked={hasAgreed} onChange={e => setHasAgreed(e.target.checked)} />
                <span>I have read and agree to the Privacy Policy and Terms of Service</span>
              </label>
            </div>

            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowAgreementModal(false)}>Cancel</button>
              <button
                className="cta-btn"
                onClick={() => {
                  if (!hasAgreed) return
                  setShowAgreementModal(false)
                  // proceed with final registration action — here we navigate to login
                  onNavigateToLogin()
                }}
                disabled={!hasAgreed}
              >
                I Agree & Create Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Register
