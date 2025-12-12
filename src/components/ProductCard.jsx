import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAddToCart, useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const addToCart = useAddToCart();
  const { cart } = useCart();

  // Vérifier si le produit est déjà dans le panier
  const isInCart = cart.some(item => item.id === product.id);
  
  // Images spécifiques par catégorie
  const getProductImage = (product) => {
    const imagesByCategory = {
      'Smartphones': [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&auto=format&fit=crop', // iPhone
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop', // Smartphone
        'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&auto=format&fit=crop'  // Smartphone 2
      ],
      'Ordinateurs': [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&auto=format&fit=crop', // MacBook
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&auto=format&fit=crop', // Laptop
        'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400&auto=format&fit=crop'  // Laptop 2
      ],
      'TV & Home Cinema': [
        'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&auto=format&fit=crop', // TV
        'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400&auto=format&fit=crop', // TV 2
        'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&auto=format&fit=crop'  // TV 3
      ],
      'Audio': [
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&auto=format&fit=crop', // Casque
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop', // Casque 2
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&auto=format&fit=crop'  // Casque 3
      ],
      'Drones': [
        'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&auto=format&fit=crop', // Drone
        'https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=400&auto=format&fit=crop', // Drone 2
        'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&auto=format&fit=crop'  // Drone 3
      ],
      'Montres connectées': [
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&auto=format&fit=crop', // Apple Watch
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop', // Smart Watch
        'https://images.unsplash.com/photo-1434493650001-7d3c6c0c0c0b?w=400&auto=format&fit=crop'  // Watch 3
      ],
      'Gaming': [
        'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&auto=format&fit=crop', // PS5
        'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&auto=format&fit=crop', // Console
        'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&auto=format&fit=crop'  // Manette
      ],
      'Électroménager': [
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&auto=format&fit=crop', // Aspirateur
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&auto=format&fit=crop', // Robot
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop'  // Appareil
      ],
      'default': [
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&auto=format&fit=crop', // Produit générique
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop'
      ]
    };

    const categoryImages = imagesByCategory[product.category] || imagesByCategory['default'];
    return categoryImages[product.id % categoryImages.length];
  };

  // Fonction async pour ajouter au panier
  const handleAddToCart = async () => {
    try {
      setIsAddingToCart(true);
      
      // Utilisation du hook async/await du CartContext
      const result = await addToCart(product, 1, true);
      
      if (result.success) {
        console.log(`✅ ${product.name} ajouté au panier avec succès`);
      } else {
        console.error(`❌ Erreur: ${result.message}`);
        // Tu pourrais ajouter une notification d'erreur ici
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout au panier:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  // Fonction async pour l'action rapide "Vue rapide"
  const handleQuickView = async () => {
    try {
      // Simulation d'une action async
      await new Promise(resolve => setTimeout(resolve, 100));
      console.log(`Vue rapide: ${product.name}`);
    } catch (error) {
      console.error('Erreur vue rapide:', error);
    }
  };

  // Fonction async pour l'action rapide "Comparer"
  const handleCompare = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 150));
      console.log(`Produit ${product.name} ajouté à la comparaison`);
    } catch (error) {
      console.error('Erreur comparaison:', error);
    }
  };

  return (
    <div 
      className="product-card fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="product-badges">
        {product.isNew && <span className="badge new">NOUVEAU</span>}
        {product.isBestSeller && <span className="badge bestseller">BESTSELLER</span>}
        {product.discount > 0 && (
          <span className="badge discount">-{product.discount}%</span>
        )}
        {product.stock < 10 && (
          <span className="badge stock">Stock bas</span>
        )}
      </div>

      {/* Wishlist Button */}
      <button 
        className={`wishlist-btn ${isLiked ? 'active' : ''}`}
        onClick={() => setIsLiked(!isLiked)}
        aria-label={isLiked ? "Retirer des favoris" : "Ajouter aux favoris"}
      >
        {isLiked ? '❤️' : '🤍'}
      </button>

      {/* Quick Actions on Hover */}
      {isHovered && (
        <div className="quick-actions">
          <button 
            className="quick-btn" 
            title="Vue rapide"
            onClick={handleQuickView}
          >
            👁️
          </button>
          <button 
            className="quick-btn" 
            title="Comparer"
            onClick={handleCompare}
          >
            ⚖️
          </button>
          <button 
            className="quick-btn" 
            title="Ajouter au panier"
            onClick={handleAddToCart}
            disabled={isAddingToCart}
          >
            {isAddingToCart ? '⏳' : '🛒'}
          </button>
        </div>
      )}

      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image">
          <img 
            src={getProductImage(product)}
            alt={product.name}
            loading="lazy"
            className="product-img"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&auto=format&fit=crop';
            }}
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        
        {/* Rating */}
        <div className="product-rating">
          <div className="stars">
            {'★'.repeat(Math.floor(product.rating))}
            {'☆'.repeat(5 - Math.floor(product.rating))}
          </div>
          <span className="rating-count">({product.reviewCount})</span>
          <span className="rating-text">{product.rating}/5</span>
        </div>

        {/* Price */}
        <div className="product-price">
          <div className="price-main">
            <span className="current-price">{product.price.toLocaleString()}€</span>
            {product.originalPrice && (
              <span className="original-price">{product.originalPrice.toLocaleString()}€</span>
            )}
          </div>
          {product.price > 100 && (
            <div className="price-installment">
              ou 4x {(product.price / 4).toFixed(2)}€
            </div>
          )}
        </div>

        {/* Color Options */}
        {product.colors && product.colors.length > 0 && (
          <div className="color-options">
            {product.colors.map((color, index) => (
              <span 
                key={index} 
                className="color-dot"
                style={{ backgroundColor: color }}
                title={`Couleur ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Add to Cart Button avec Async/Await */}
        <button 
          className={`add-to-cart-btn ${isInCart ? 'in-cart' : ''} ${isAddingToCart ? 'loading' : ''}`}
          onClick={handleAddToCart}
          disabled={isAddingToCart}
        >
          <span className="cart-icon">
            {isAddingToCart ? '⏳' : isInCart ? '✓' : '🛒'}
          </span>
          {isAddingToCart ? 'Ajout en cours...' : isInCart ? 'Déjà au panier' : 'Ajouter au panier'}
        </button>

        {/* Additional Info */}
        <div className="product-meta">
          {product.freeShipping && (
            <span className="meta-item">🚚 Livraison gratuite</span>
          )}
          {product.inStock ? (
            <span className="meta-item stock-available">✓ En stock</span>
          ) : (
            <span className="meta-item stock-unavailable">✗ Rupture</span>
          )}
          {product.fastDelivery && (
            <span className="meta-item">⚡ 24h</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;