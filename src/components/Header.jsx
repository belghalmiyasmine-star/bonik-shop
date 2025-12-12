import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <p>🎁 Livraison gratuite à partir de 50€ | ⚡ Support 24/7</p>
        </div>
      </div>

      <div className="header-main">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <div className="logo">
              <Link to="/">
                <h1>BONIK</h1>
                <span>Premium Store</span>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="search-container">
              <input 
                type="text" 
                placeholder="Rechercher des produits, marques..." 
                className="search-input"
              />
              <button className="search-btn">
                <span className="search-icon">🔍</span>
              </button>
            </div>

            {/* User Actions */}
            <div className="user-actions">
              <div className="action-item">
                <span className="action-icon">👤</span>
                <span className="action-text">Compte</span>
              </div>
              <div className="action-item">
                <span className="action-icon">❤️</span>
                <span className="action-text">Favoris</span>
              </div>
              <div className="action-item cart-item">
                <Link to="/cart">
                  <span className="action-icon">🛒</span>
                  <span className="cart-badge">3</span>
                </Link>
                <div className="cart-preview">
                  <p>3 articles - 299.97€</p>
                  <Link to="/cart" className="view-cart-btn">Voir panier</Link>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="menu-toggle" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              ☰
            </button>
          </div>

          {/* Navigation */}
          <nav className={`main-nav ${isMenuOpen ? 'active' : ''}`}>
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              Accueil
            </NavLink>
            
  
            <NavLink to="/deals" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              Promotions
            </NavLink>
            
            <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              À propos
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;