import React from 'react'
import './Header.css'

interface HeaderProps {
  currentPage?: 'login' | 'register'
  onNavigateToLogin?: () => void
  onNavigateToRegister?: () => void
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigateToLogin, onNavigateToRegister }) => {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand-icon">🎵</span>
        <span className="brand-text">Musika Lokal</span>
      </div>
      <nav className="header-nav">
        <a className="nav-link">Home</a>
        <a className="nav-link">Discover</a>
        <a className="nav-link">Book</a>
        <a className="nav-link">Manage</a>
        <div className="nav-actions">
          <button 
            className={`btn-secondary ${currentPage === 'register' ? 'active' : ''}`}
            onClick={onNavigateToRegister}
          >
            Register
          </button>
          <button 
            className={`btn-primary ${currentPage === 'login' ? 'active' : ''}`}
            onClick={onNavigateToLogin}
          >
            Login
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Header
