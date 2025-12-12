import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    // Récupérer le panier depuis localStorage au démarrage
    try {
      const savedCart = localStorage.getItem('bonik-cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Erreur lors du chargement du panier:', error);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sauvegarder le panier dans localStorage à chaque modification
  useEffect(() => {
    try {
      localStorage.setItem('bonik-cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du panier:', error);
    }
  }, [cart]);

  // Ajouter un produit au panier
  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        // Si le produit existe déjà, mettre à jour la quantité
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Si c'est un nouveau produit, l'ajouter au panier
        return [...prevCart, { 
          ...product, 
          quantity,
          addedAt: new Date().toISOString()
        }];
      }
    });
    
    // Ouvrir le panier (optionnel)
    // setIsCartOpen(true);
  };

  // Retirer un produit du panier
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // Mettre à jour la quantité d'un produit
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  // Vider complètement le panier
  const clearCart = () => {
    setCart([]);
  };

  // Calculer le total du panier
  const cartTotal = cart.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  // Calculer le nombre total d'articles
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Calculer le total des économies (si prix original)
  const totalSavings = cart.reduce(
    (savings, item) => {
      if (item.originalPrice) {
        return savings + ((item.originalPrice - item.price) * item.quantity);
      }
      return savings;
    },
    0
  );

  // Vérifier si le panier est vide
  const isCartEmpty = cart.length === 0;

  // Toggle l'état du panier (ouvert/fermé)
  const toggleCart = () => setIsCartOpen(!isCartOpen);

  // Obtenir un produit spécifique du panier
  const getProduct = (productId) => {
    return cart.find(item => item.id === productId);
  };

  return (
    <CartContext.Provider value={{
      // État
      cart,
      isCartOpen,
      
      // Calculs
      cartTotal: parseFloat(cartTotal.toFixed(2)),
      itemCount,
      totalSavings: parseFloat(totalSavings.toFixed(2)),
      isCartEmpty,
      
      // Actions
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleCart,
      getProduct,
      
      // Fonctions utilitaires
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      
      // Formattage
      formattedTotal: cartTotal.toLocaleString('fr-FR', {
        style: 'currency',
        currency: 'EUR'
      }),
      formattedSavings: totalSavings.toLocaleString('fr-FR', {
        style: 'currency',
        currency: 'EUR'
      })
    }}>
      {children}
    </CartContext.Provider>
  );
};

// Hook personnalisé pour l'ajout rapide au panier
export const useAddToCart = () => {
  const { addToCart, toggleCart } = useCart();
  
  return (product, quantity = 1, showNotification = true) => {
    addToCart(product, quantity);
    
    if (showNotification) {
      // Ici, tu pourrais ajouter une notification
      console.log(`✅ ${product.name} ajouté au panier`);
      
      // Option: ouvrir le panier automatiquement
      // toggleCart();
    }
  };
}; 