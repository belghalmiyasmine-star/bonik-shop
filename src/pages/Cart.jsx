import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { 
    cart, 
    cartTotal, 
    itemCount, 
    removeFromCart, 
    updateQuantity, 
    clearCart,
    formattedTotal,
    formattedSavings
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <Header />
        <main className="cart-main empty-cart">
          <div className="container">
            <div className="empty-cart-content">
              <div className="empty-cart-icon">🛒</div>
              <h1>Votre panier est vide</h1>
              <p>Commencez vos achats et remplissez-le avec nos produits exclusifs</p>
              <Link to="/products" className="btn-primary">
                Découvrir nos produits
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="cart-page">
      <Header />
      <main className="cart-main">
        <div className="container">
          <h1 className="page-title">🛒 Votre Panier</h1>
          <p className="page-subtitle">{itemCount} article{itemCount > 1 ? 's' : ''} dans votre panier</p>

          <div className="cart-layout">
            {/* Cart Items */}
            <div className="cart-items">
              <div className="cart-header">
                <h2>Articles</h2>
                <button onClick={clearCart} className="clear-cart-btn">
                  Vider le panier
                </button>
              </div>
              
              {cart.map(item => (
                <div key={item.id} className="cart-item-card">
                  <div className="cart-item-image">
                    <img 
                      src={item.image || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400'} 
                      alt={item.title || item.name} 
                    />
                  </div>
                  
                  <div className="cart-item-info">
                    <h3 className="item-title">{item.title || item.name}</h3>
                    <p className="item-category">{item.category}</p>
                    <div className="item-price">
                      <span className="current">{item.price}€</span>
                      {item.originalPrice && (
                        <span className="original">{item.originalPrice}€</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        –
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    
                    <div className="item-total">
                      {(item.price * item.quantity).toFixed(2)}€
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="remove-btn"
                      title="Supprimer"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="cart-summary">
              <h2>Récapitulatif</h2>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>Sous-total ({itemCount} article{itemCount > 1 ? 's' : ''})</span>
                  <span>{formattedTotal}</span>
                </div>
                
                <div className="summary-row">
                  <span>Livraison</span>
                  <span className="free">Gratuite</span>
                </div>
                
                {formattedSavings !== '0,00 €' && (
                  <div className="summary-row savings">
                    <span>Économies</span>
                    <span>-{formattedSavings}</span>
                  </div>
                )}
                
                <div className="summary-row total">
                  <span>Total TTC</span>
                  <span className="total-price">{formattedTotal}</span>
                </div>
              </div>
              
              <div className="summary-actions">
                <button 
                  className="checkout-btn"
                  onClick={() => setIsCheckingOut(true)}
                  disabled={isCheckingOut}
                >
                  {isCheckingOut ? 'Traitement en cours...' : 'Procéder au paiement'}
                </button>
                
                <Link to="/products" className="continue-shopping">
                  ← Continuer mes achats
                </Link>
              </div>
              
              <div className="payment-methods">
                <p>Paiement sécurisé</p>
                <div className="payment-icons">
                  <span>💳</span>
                  <span>📱</span>
                  <span>🏦</span>
                  <span>🔒</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;