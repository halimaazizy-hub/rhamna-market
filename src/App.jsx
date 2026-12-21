import { products } from "./data/products";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Header 
        totalProducts={products.length} 
        visibleCount={products.length} 
        favoritesCount={0} 
      />

      <main className="catalogue-title">
        <span className="small-badge"> 100% Local • Rhamna</span>
        <h2>Notre <span>Catalogue</span></h2>
        <p>Découvrez {products.length} produits authentiques du terroir de Rhamna</p>
        <div className="line"></div>
      </main>

      <Footer totalCount={products.length} />
    </div>
  );
}