import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { fetchProductById } from '../services/api';
import { useAddToCart, useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  const addToCart = useAddToCart();
  const { cart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Produit non trouvé');
      } finally {
        setLoading(false);
      }
    };
    
    loadProduct();
  }, [id]);

  if (loading) return <div className="loading-page">Chargement...</div>;
  if (error) return <div className="error-page">{error}</div>;
  if (!product) return <div className="error-page">Produit introuvable</div>;

  const isInCart = cart.some(item => item.id === product.id);
  const discount = product.originalPrice ? 
    Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  const images = [
    product.image,
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800'
  ];

  return (
    <div className="product-detail-page">
      <Header />
      
      <main className="product-detail-main">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <button onClick={() => navigate('/')}>Accueil</button>
            <span>›</span>
            <button onClick={() => navigate('/products')}>Produits</button>
            <span>›</span>
            <span className="current">{product.title}</span>
          </nav>

          <div className="product-detail-grid">
            {/* Images Gallery */}
            <div className="product-images">
              <div className="main-image">
                <img src={images[selectedImage]} alt={product.title} />
                {discount > 0 && (
                  <div className="discount-badge">-{discount}%</div>
                )}
              </div>
              
              <div className="image-thumbnails">
                {images.map((img, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={img} alt={`Vue ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
              <div className="product-header">
                <h1 className="product-title">{product.title}</h1>
                <div className="product-rating">
                  {'★'.repeat(4)}☆
                  <span className="rating-text">4.5/5 (128 avis)</span>
                </div>
              </div>

              <p className="product-description">
                {product.description || "Produit de haute qualité avec garantie constructeur."}
              </p>

              {/* Price */}
              <div className="product-price-section">
                <div className="price-display">
                  <span className="current-price">{product.price}€</span>
                  {product.originalPrice && (
                    <>
                      <span className="original-price">{product.originalPrice}€</span>
                      <span className="savings">Économisez {(product.originalPrice - product.price).toFixed(2)}€</span>
                    </>
                  )}
                </div>
                
                {product.price > 100 && (
                  <div className="installment">
                    ou 4x {(product.price / 4).toFixed(2)}€ sans frais
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="product-features">
                <div className="feature">
                  <span className="feature-icon">🚚</span>
                  <div>
                    <strong>Livraison gratuite</strong>
                    <p>Sous 24-48h en France</p>
                  </div>
                </div>
                <div className="feature">
                  <span className="feature-icon">🔄</span>
                  <div>
                    <strong>Retour facile</strong>
                    <p>30 jours pour changer d'avis</p>
                  </div>
                </div>
                <div className="feature">
                  <span className="feature-icon">🔒</span>
                  <div>
                    <strong>Paiement sécurisé</strong>
                    <p>Cryptage SSL 256-bit</p>
                  </div>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="cart-actions">
                <div className="quantity-selector">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                  >
                    –
                  </button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)}>+</button>
                </div>

                <button 
                  className={`add-to-cart-btn ${isInCart ? 'in-cart' : ''}`}
                  onClick={() => addToCart(product, quantity)}
                >
                  <span className="cart-icon">
                    {isInCart ? '✓' : '🛒'}
                  </span>
                  {isInCart ? 'Déjà au panier' : 'Ajouter au panier'}
                </button>

                <button className="buy-now-btn">
                  Acheter maintenant
                </button>
              </div>

              {/* Stock & Delivery */}
              <div className="product-meta">
                <div className="meta-item">
                  <span className="meta-icon">📦</span>
                  <span>Stock: <strong>{product.stock || 15} disponibles</strong></span>
                </div>
                <div className="meta-item">
                  <span className="meta-icon">⚡</span>
                  <span>Livraison: <strong>24-48h</strong></span>
                </div>
                <div className="meta-item">
                  <span className="meta-icon">🏷️</span>
                  <span>Catégorie: <strong>{product.category}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="product-tabs">
            <button className="tab active">Description</button>
            <button className="tab">Spécifications</button>
            <button className="tab">Avis (128)</button>
            <button className="tab">FAQ</button>
          </div>

          <div className="tab-content">
            <h3>Description détaillée</h3>
            <p>
              Découvrez l'excellence avec {product.title}. Ce produit allie performance et design pour une expérience utilisateur incomparable.
              Fabriqué avec des matériaux de qualité premium, il est conçu pour durer dans le temps.
            </p>
            
            <ul className="features-list">
              <li>✅ Garantie constructeur 2 ans</li>
              <li>✅ Support technique 24/7</li>
              <li>✅ Compatible avec tous les systèmes</li>
              <li>✅ Guide d'utilisation inclus</li>
            </ul>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductDetail;