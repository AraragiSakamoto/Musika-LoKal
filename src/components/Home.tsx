import React from 'react'
import './Home.css'

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-logo">MUSIKA<br/>LOKAL</div>
          <p className="hero-subtitle">Find • Book • Play — Celebrate Local Music</p>
        </div>
      </section>

      <section className="section container">
        <h3 className="section-title">Featured Musicians / Venues / Studios</h3>
        <div className="card-grid">
          <article className="card">
            <img src="https://picsum.photos/seed/guitar/400/220" alt="Guitarist" />
            <h4>Guitarist</h4>
            <p className="muted">Local musician</p>
          </article>

          <article className="card">
            <img src="https://picsum.photos/seed/venue/400/220" alt="Live Music Venue" />
            <h4>Live Music Venue</h4>
            <p className="muted">Popular venue</p>
          </article>

          <article className="card">
            <img src="https://picsum.photos/seed/studio/400/220" alt="Recording Studio" />
            <h4>Recording Studio</h4>
            <p className="muted">Professional studio</p>
          </article>
        </div>
      </section>

      <section className="section container">
        <h3 className="section-title">Just For You</h3>
        <div className="card-grid">
          <article className="card">
            <img src="https://picsum.photos/seed/guitar2/400/220" alt="Guitarist" />
            <h4>Guitarist</h4>
            <p className="muted">Local musician</p>
          </article>

          <article className="card">
            <img src="https://picsum.photos/seed/venue2/400/220" alt="Live Music Venue" />
            <h4>Live Music Venue</h4>
            <p className="muted">Popular venue</p>
          </article>

          <article className="card">
            <img src="https://picsum.photos/seed/studio2/400/220" alt="Recording Studio" />
            <h4>Recording Studio</h4>
            <p className="muted">Professional studio</p>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Home
