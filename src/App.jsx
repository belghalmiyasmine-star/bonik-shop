import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Deals from './pages/Deals';
import About from './pages/About'; // <-- AJOUTER CET IMPORT
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<About />} /> {/* Cette route est OK maintenant */}
        <Route path="/deals" element={<Deals />} />
      </Routes>
    </Router>
  );
}

export default App;