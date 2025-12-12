import Header from '../components/Header';
import Footer from '../components/Footer';
import './Checkout.css';

const Checkout = () => {
  return (
    <div className="checkout-page">
      <Header />
      <main className="checkout-main">
        <div className="container">
          <h1>🚧 Page en construction</h1>
          <p>Le processus de paiement sera implémenté prochainement.</p>
          <a href="/cart" className="btn-primary">
            Retour au panier
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;