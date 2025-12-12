import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <section className="hero-banner">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">🎉 NOUVEAUTÉ 2024</span>
            <h1 className="hero-title">
              Technologie de pointe <br />
              <span className="highlight">Jusqu'à 60% de réduction</span>
            </h1>
            <p className="hero-description">
              Découvrez notre collection exclusive de produits high-tech 
              aux meilleurs prix du marché. Livraison gratuite et retour facile.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">Acheter maintenant</button>
              <button className="btn-secondary">Découvrir</button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Clients satisfaits</span>
              </div>
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Produits</span>
              </div>
              <div className="stat">
                <span className="stat-number">24h</span>
                <span className="stat-label">Livraison express</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <div className="main-image">📱💻⌚</div>
              <div className="floating-badge price-badge">
                <span>À partir de</span>
                <strong>299€</strong>
              </div>
              <div className="floating-badge rating-badge">
                ⭐⭐⭐⭐⭐ 4.8/5
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;