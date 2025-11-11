import React, { useState } from 'react'
import './Login.css'
import Header from './Header'

interface LoginProps {
  onNavigateToRegister: () => void
}

const Login: React.FC<LoginProps> = ({ onNavigateToRegister }) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="login-page">
      <Header currentPage="login" onNavigateToRegister={onNavigateToRegister} />

      <main className="login-grid">
        <section className="left">
          <h1 className="title">Welcome back</h1>

          <label className="field">
            <span className="label">Email</span>
            <input className="input" placeholder="Enter your email" />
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
                aria-label="toggle password visibility"
                onClick={() => setShowPassword((s) => !s)}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </label>

          <a className="forgot">Forgot password?</a>

          <button className="cta-btn" aria-label="Login">Login</button>

          <p className="small muted">Don't have an account? <a onClick={onNavigateToRegister} style={{ cursor: 'pointer' }}>Register</a></p>
        </section>

        <section className="right">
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

          <h2 className="right-title">Join the community of music lovers</h2>
          <p className="right-desc">Connect with musicians, venues, and studios. Discover local talent and events.</p>
        </section>
      </main>
    </div>
  )
}

export default Login
