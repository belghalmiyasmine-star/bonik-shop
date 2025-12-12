import { 
  getProductsFromFirebase, 
  getProductByIdFromFirebase 
} from './firebase';

const API_BASE = 'https://fakestoreapi.com';

// Utilise Firebase en premier, fallback sur fakestoreapi
export const fetchProducts = async () => {
  try {
    console.log('🔄 Tentative Firebase...');
    const firebaseProducts = await getProductsFromFirebase();
    
    if (firebaseProducts && firebaseProducts.length > 0) {
      return firebaseProducts;
    }
    
    // Fallback à l'API
    console.log('🔄 Fallback sur fakestoreapi...');
    const response = await fetch(`${API_BASE}/products`);
    const data = await response.json();
    
    // Option: Sauvegarder dans Firebase pour la prochaine fois
    // await saveProductsToFirebase(data);
    
    return data;
  } catch (error) {
    console.error('❌ Erreur totale:', error);
    return getLocalProducts(); // Fallback local
  }
};

export const fetchProductById = async (id) => {
  try {
    const product = await getProductByIdFromFirebase(id);
    return product;
  } catch (error) {
    console.error(`❌ Erreur produit ${id}:`, error);
    return getLocalProductById(id);
  }
};

export const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_BASE}/products/categories`);
    return await response.json();
  } catch (error) {
    return ['electronics', 'jewelery', 'men\'s clothing', 'women\'s clothing'];
  }
};

// Fonctions de fallback (gardées)
const getLocalProducts = () => [/* ... */];
const getLocalProductById = (id) => null;
