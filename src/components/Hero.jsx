import './../styles/hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div className="hero-photo-wrap">
          <div className="hero-photo-frame">
            <img src="/profile.png" alt="Endegena — portrait" className="hero-photo" />
            <div className="hero-photo-glow" aria-hidden="true"></div>
          </div>
        </div>

        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            Hello, I'm
          </p>
          <h1 className="hero-title">
            Endegena
            <span className="hero-title-accent">.</span>
          </h1>
          <h2 className="hero-role">
            Web Developer <span className="hero-role-divider">/</span> Database Administrator
          </h2>
          <p className="hero-tagline">
            I architect efficient, scalable web applications and engineer robust data systems
            that help products perform at their best — from first prototype to enterprise scale.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View My Work</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a href="#contact" className="btn btn-ghost">
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="hero-stats" aria-label="Quick stats">
            <div className="stat">
              <span className="stat-value">1+</span>
              <span className="stat-label">Years building</span>
            </div>
            <div className="stat">
              <span className="stat-value">5+</span>
              <span className="stat-label">Projects shipped</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
