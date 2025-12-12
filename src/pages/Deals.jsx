import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import './Deals.css';

const Deals = () => {
  const deals = [
    {
      id: 101,
      name: "iPhone 13 -50%",
      category: "Smartphones",
      price: 599,
      originalPrice: 1199,
      discount: 50,
      rating: 4.7,
      reviewCount: 3245,
      description: "Ancien modèle mais toujours performant, promotion exceptionnelle",
      isNew: false,
      isBestSeller: true,
      stock: 8,
      colors: ['#1f2937', '#6b7280'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 102,
      name: "Samsung TV 55\" -40%",
      category: "TV & Home Cinema",
      price: 449,
      originalPrice: 749,
      discount: 40,
      rating: 4.5,
      reviewCount: 892,
      description: "TV 4K UHD Smart TV, dernière pièces en stock",
      isNew: false,
      isBestSeller: false,
      stock: 3,
      colors: ['#1f2937'],
      freeShipping: true,
      inStock: true,
      fastDelivery: false
    },
    {
      id: 103,
      name: "Bose Headphones -35%",
      category: "Audio",
      price: 199,
      originalPrice: 299,
      discount: 35,
      rating: 4.8,
      reviewCount: 1567,
      description: "Casque noise cancelling, qualité audio premium",
      isNew: false,
      isBestSeller: true,
      stock: 15,
      colors: ['#1f2937', '#6b7280'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 104,
      name: "Lenovo Laptop -45%",
      category: "Ordinateurs",
      price: 699,
      originalPrice: 1299,
      discount: 45,
      rating: 4.4,
      reviewCount: 567,
      description: "Ordinateur portable gaming, SSD 512GB, RTX 3050",
      isNew: false,
      isBestSeller: false,
      stock: 5,
      colors: ['#1f2937'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 105,
      name: "GoPro Hero 10 -30%",
      category: "Photo & Vidéo",
      price: 349,
      originalPrice: 499,
      discount: 30,
      rating: 4.9,
      reviewCount: 1234,
      description: "Caméra d'action 5.3K, stabilisation HyperSmooth 4.0",
      isNew: true,
      isBestSeller: true,
      stock: 12,
      colors: ['#1f2937', '#dc2626'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 106,
      name: "Nintendo Switch -25%",
      category: "Gaming",
      price: 249,
      originalPrice: 329,
      discount: 25,
      rating: 4.8,
      reviewCount: 2789,
      description: "Console hybride avec jeu Mario Kart inclus",
      isNew: false,
      isBestSeller: true,
      stock: 22,
      colors: ['#1f2937', '#dc2626'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    },
    {
      id: 107,
      name: "Robot Aspirateur -55%",
      category: "Électroménager",
      price: 179,
      originalPrice: 399,
      discount: 55,
      rating: 4.3,
      reviewCount: 456,
      description: "Aspirateur robot intelligent avec cartographie",
      isNew: false,
      isBestSeller: false,
      stock: 7,
      colors: ['#1f2937', '#fbbf24'],
      freeShipping: true,
      inStock: true,
      fastDelivery: false
    },
    {
      id: 108,
      name: "Montre Fitness -60%",
      category: "Montres connectées",
      price: 79,
      originalPrice: 199,
      discount: 60,
      rating: 4.2,
      reviewCount: 789,
      description: "Montre sportive avec GPS et moniteur cardiaque",
      isNew: false,
      isBestSeller: true,
      stock: 18,
      colors: ['#1f2937', '#10b981', '#3b82f6'],
      freeShipping: true,
      inStock: true,
      fastDelivery: true
    }
  ];

  return (
    <div className="deals-page">
      <Header />
      <main className="deals-main">
        <div className="container">
          <div className="deals-header">
            <h1 className="deals-title">🔥 TOUTES NOS PROMOTIONS</h1>
            <p className="deals-subtitle">Découvrez nos offres exceptionnelles à prix cassés</p>
            <div className="deals-count">
              <span className="count-badge">{deals.length} produits en promotion</span>
              <span className="count-timer">Fin des promos dans: 3j 12h 45m</span>
            </div>
          </div>
          
          <div className="products-grid">
            {deals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="deals-info">
            <div className="info-card">
              <div className="info-icon">🎯</div>
              <h3>Garantie Prix Bas</h3>
              <p>Nous garantissons les prix les plus bas du marché</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🔄</div>
              <h3>Retour Facile</h3>
              <p>30 jours pour changer d'avis sur les promotions</p>
            </div>
            <div className="info-card">
              <div className="info-icon">⚡</div>
              <h3>Stock Limitée</h3>
              <p>Ces offres sont en quantités limitées</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Deals;