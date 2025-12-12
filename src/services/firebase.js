import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, getDoc, doc } from 'firebase/firestore';

// 🔐 TES VRAIES CONFIGURATIONS FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyCZil5ADcCZDSyJ6L1P832oJVM40Y-URrw",
  authDomain: "bonik-ecommerce-5c7d4.firebaseapp.com",
  projectId: "bonik-ecommerce-5c7d4",
  storageBucket: "bonik-ecommerce-5c7d4.firebasestorage.app",
  messagingSenderId: "792765128350",
  appId: "1:792765128350:web:2bb071a74e5dac4cb4e58f",
  measurementId: "G-KGCNQ6DJ8R"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Références aux collections
export const productsRef = collection(db, 'products');
export const categoriesRef = collection(db, 'categories');

// Fonctions pour récupérer les données
export const getProductsFromFirebase = async () => {
  try {
    console.log('🔥 Tentative de connexion Firebase...');
    const snapshot = await getDocs(productsRef);
    const products = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log(`✅ CONNECTÉ ! ${products.length} produits chargés depuis Firebase`);
    return products;
  } catch (error) {
    console.error('❌ Erreur Firebase:', error.message);
    // Fallback sur l'API fakestore
    console.log('🔄 Fallback sur fakestoreapi...');
    const response = await fetch('https://fakestoreapi.com/products');
    return await response.json();
  }
};

export const getProductByIdFromFirebase = async (id) => {
  try {
    const docRef = doc(db, 'products', id.toString());
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log('Produit non trouvé dans Firebase, fallback API');
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      return await response.json();
    }
  } catch (error) {
    console.error('Erreur Firebase:', error);
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    return await response.json();
  }
};

export default db;