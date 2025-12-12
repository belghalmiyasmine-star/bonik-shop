import Header from '../components/Header';
import Footer from '../components/Footer';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <Header />
      <main className="about-main">
        <div className="container">
          <h1 className="page-title">À propos de Bonik</h1>
          
          <div className="about-content">
            <div className="about-section">
              <h2>🎯 Notre Mission</h2>
              <p>
                Bonik est une plateforme e-commerce moderne dédiée à offrir les meilleurs produits 
                technologiques au meilleur prix. Nous croyons en l'innovation, la qualité et 
                l'excellence du service client.
              </p>
            </div>
            
            <div className="about-section">
              <h2>🚀 Notre Histoire</h2>
              <p>
                Fondé en 2024, Bonik a rapidement évolué pour devenir une référence dans 
                le commerce électronique de produits high-tech en France.
              </p>
            </div>
            
            <div className="about-section">
              <h2>⭐ Nos Valeurs</h2>
              <ul className="values-list">
                <li><strong>Qualité :</strong> Nous sélectionnons rigoureusement chaque produit</li>
                <li><strong>Transparence :</strong> Prix clairs, pas de frais cachés</li>
                <li><strong>Service :</strong> Support client disponible 7j/7</li>
                <li><strong>Innovation :</strong> Toujours à la pointe de la technologie</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;