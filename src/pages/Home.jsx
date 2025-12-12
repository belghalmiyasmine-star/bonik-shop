import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        clearInterval(timer);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Featured Products Data
  const featuredProducts = [
    {
      id: 1,
      name: "iPhone 14 Pro Max",
      category: "Smartphones",
      price: 1299,
      originalPrice: 1499,
      discount: 13,
      rating: 4.8,
      reviewCount: 1245,
      isNew: true,
      isBestSeller: true,
      stock: 25,
      colors: ['#1f2937', '#6b7280', '#fbbf24', '#dc2626'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 2,
      name: "MacBook Pro M3",
      category: "Ordinateurs",
      price: 2499,
      originalPrice: 2799,
      discount: 11,
      rating: 4.9,
      reviewCount: 892,
      description: "16\" Retina XDR, 32GB RAM, 1TB SSD, 22h autonomie",
      isBestSeller: true,
      stock: 15,
      colors: ['#1f2937', '#fbbf24'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 3,
      name: "Samsung QLED 4K 75\"",
      category: "TV & Home Cinema",
      price: 1799,
      originalPrice: 2199,
      discount: 18,
      rating: 4.7,
      reviewCount: 567,
      description: "TV QLED 4K 75\", HDR10+, Smart TV, Design Infinity",
      isNew: true,
      stock: 8,
      colors: ['#1f2937'],
      freeShipping: true,
      inStock: true,
      fastDelivery: false
    },
    {
      id: 4,
      name: "Sony WH-1000XM5",
      category: "Audio",
      price: 349,
      originalPrice: 399,
      discount: 13,
      rating: 4.8,
      reviewCount: 2314,
      description: "Réduction de bruit ultime, 30h batterie, Hi-Res Audio",
      isBestSeller: true,
      stock: 42,
      colors: ['#1f2937', '#6b7280', '#dc2626'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 5,
      name: "DJI Air 3 Fly More",
      category: "Drones",
      price: 1499,
      originalPrice: 1699,
      discount: 12,
      rating: 4.6,
      reviewCount: 324,
      description: "Double caméra 4K, 46min vol, obstacle avoidance",
      isNew: true,
      stock: 12,
      colors: ['#1f2937', '#3b82f6'],
      freeShipping: true,
      inStock: true,
      fastDelivery: false
    },
    {
      id: 6,
      name: "Apple Watch Ultra 2",
      category: "Montres connectées",
      price: 899,
      originalPrice: 999,
      discount: 10,
      rating: 4.7,
      reviewCount: 987,
      description: "Écran Retina 49mm, 36h batterie, GPS double fréquence",
      isBestSeller: true,
      stock: 31,
      colors: ['#1f2937', '#dc2626', '#10b981'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 7,
      name: "PlayStation 5 + Spider-Man 2",
      category: "Gaming",
      price: 549,
      originalPrice: 599,
      discount: 8,
      rating: 4.9,
      reviewCount: 1567,
      description: "Édition limitée, SSD 1TB, manuel DualSense, jeu inclus",
      isNew: true,
      stock: 18,
      colors: ['#1f2937'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 8,
      name: "Dyson V15 Detect",
      category: "Électroménager",
      price: 699,
      originalPrice: 799,
      discount: 13,
      rating: 4.8,
      reviewCount: 745,
      description: "Aspirateur sans fil, détection laser, 60min autonomie",
      isBestSeller: true,
      stock: 22,
      colors: ['#1f2937', '#fbbf24'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    }
  ];

  // Categories Data
  const categories = [
    { id: 1, name: "Smartphones", icon: "📱", count: 156, color: "#3b82f6" },
    { id: 2, name: "Ordinateurs", icon: "💻", count: 89, color: "#8b5cf6" },
    { id: 3, name: "TV & Audio", icon: "📺", count: 67, color: "#ef4444" },
    { id: 4, name: "Maison Connectée", icon: "🏠", count: 124, color: "#10b981" },
    { id: 5, name: "Gaming", icon: "🎮", count: 78, color: "#f59e0b" },
    { id: 6, name: "Accessoires", icon: "🎧", count: 231, color: "#ec4899" },
    { id: 7, name: "Électroménager", icon: "🔌", count: 95, color: "#6366f1" },
    { id: 8, name: "Photo & Vidéo", icon: "📷", count: 42, color: "#14b8a6" }
  ];

  // Brands Data
  const brands = [
    { name: "Apple", icon: "🍎" },
    { name: "Samsung", icon: "📱" },
    { name: "Sony", icon: "🎧" },
    { name: "LG", icon: "📺" },
    { name: "Bose", icon: "🔊" },
    { name: "Dyson", icon: "🌀" },
    { name: "Microsoft", icon: "🪟" },
    { name: "HP", icon: "💻" },
    { name: "Dell", icon: "🖥️" },
    { name: "Canon", icon: "📸" },
    { name: "Nike", icon: "✓" },
    { name: "Adidas", icon: "🔷" }
  ];

  return (
    <div className="home-page">
      <Header />
      
      <HeroBanner />
      
      <main className="main-content">
        {/* Flash Sales Section */}
        <section className="flash-sales">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">⚡ PROMOTIONS FLASH</h2>
                <p className="section-subtitle">Offres limitées dans le temps, dépêchez-vous !</p>
              </div>
              <div className="countdown">
                <div className="countdown-item">
                  <span className="countdown-value">
                    {timeLeft.days.toString().padStart(2, '0')}
                  </span>
                  <span className="countdown-label">Jours</span>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-item">
                  <span className="countdown-value">
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </span>
                  <span className="countdown-label">Heures</span>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-item">
                  <span className="countdown-value">
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </span>
                  <span className="countdown-label">Minutes</span>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-item">
                  <span className="countdown-value">
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </span>
                  <span className="countdown-label">Secondes</span>
                </div>
              </div>
            </div>
            
            <div className="products-grid">
              {featuredProducts.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <div className="text-center">
              <button 
                className="btn-view-all"
                onClick={() => navigate('/deals')}
              >
                Voir toutes les promos <span className="arrow">→</span>
              </button>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">✨ CATÉGORIES POPULAIRES</h2>
              <a href="/categories" className="view-all-link">
                Explorer toutes les catégories <span className="arrow">→</span>
              </a>
            </div>
            
            <div className="categories-grid">
              {categories.map(category => (
                <div 
                  key={category.id} 
                  className="category-card hover-lift"
                  style={{ '--category-color': category.color }}
                >
                  <div className="category-icon">{category.icon}</div>
                  <h3 className="category-name">{category.name}</h3>
                  <p className="category-count">{category.count} produits</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="featured-products">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">🔥 PRODUITS EN VEDETTE</h2>
              <div className="view-all">
                <a href="/products">Voir tout le catalogue</a>
                <span className="arrow">→</span>
              </div>
            </div>
            
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        
        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <h2 className="section-title">💎 POURQUOI CHOISIR BONIK ?</h2>
            <div className="features-grid">
              <div className="feature-card slide-in">
                <div className="feature-icon">🚚</div>
                <h3 className="feature-title">Livraison Express</h3>
                <p className="feature-text">
                  Livraison gratuite en 24-48h partout en France métropolitaine
                </p>
              </div>
              
              <div className="feature-card slide-in" style={{ animationDelay: '0.1s' }}>
                <div className="feature-icon">🔒</div>
                <h3 className="feature-title">Paiement 100% Sécurisé</h3>
                <p className="feature-text">
                  Cryptage SSL 256-bit et protection des données personnelles
                </p>
              </div>
              
              <div className="feature-card slide-in" style={{ animationDelay: '0.2s' }}>
                <div className="feature-icon">🔄</div>
                <h3 className="feature-title">Retours Faciles</h3>
                <p className="feature-text">
                  30 jours pour changer d'avis, retours gratuits et simplifiés
                </p>
              </div>
              
              <div className="feature-card slide-in" style={{ animationDelay: '0.3s' }}>
                <div className="feature-icon">📞</div>
                <h3 className="feature-title">Support Premium</h3>
                <p className="feature-text">
                  Assistance 7j/7 par nos experts, réponse sous 2h maximum
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section améliorée */}
        <section className="newsletter-section">
          <div className="container">
            <div className="newsletter-card">
              <div className="newsletter-content">
                <div className="newsletter-icon">📧</div>
                <h2 className="newsletter-title">Ne manquez aucune offre !</h2>
                <p className="newsletter-text">
                  Inscrivez-vous à notre newsletter pour être le premier informé de nos
                  <strong> promotions exclusives</strong>, <strong>nouveaux produits</strong> et 
                  <strong> ventes flash</strong>.
                </p>
                
                <div className="newsletter-stats">
                  <div className="stat">
                    <span className="stat-number">50K+</span>
                    <span className="stat-label">Abonnés</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">30%</span>
                    <span className="stat-label">Réduction exclusive</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">24h</span>
                    <span className="stat-label">Accès anticipé</span>
                  </div>
                </div>
                
                <form className="newsletter-form">
                  <div className="input-group">
                    <input 
                      type="email" 
                      placeholder="Votre adresse email professionnelle" 
                      className="newsletter-input"
                      required
                    />
                    <button type="submit" className="newsletter-btn">
                      <span className="btn-text">S'abonner</span>
                      <span className="btn-icon">→</span>
                    </button>
                  </div>
                  
                  <div className="newsletter-perks">
                    <div className="perk">
                      <span className="perk-icon">🎁</span>
                      <span>Code promo de bienvenue</span>
                    </div>
                    <div className="perk">
                      <span className="perk-icon">⭐</span>
                      <span>Accès aux ventes privées</span>
                    </div>
                    <div className="perk">
                      <span className="perk-icon">📱</span>
                      <span>Notifications personnalisées</span>
                    </div>
                  </div>
                </form>
                
                <p className="newsletter-note">
                  En vous inscrivant, vous acceptez notre 
                  <a href="/privacy" className="privacy-link"> politique de confidentialité</a>. 
                  Désinscription possible à tout moment.
                </p>
              </div>
              
              <div className="newsletter-visual">
                <div className="visual-content">
                  <div className="discount-badge">-30%</div>
                  <div className="email-illustration">✉️</div>
                  <div className="floating-icon">🔥</div>
                  <div className="floating-icon">🎉</div>
                  <div className="floating-icon">💎</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home; 