import React from 'react'
import './Header.css'

const Header: React.FC = () => {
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
          <button className="btn-secondary">Register</button>
          <button className="btn-primary">Login</button>
        </div>
      </nav>
    </header>
  )
}

export default Header
