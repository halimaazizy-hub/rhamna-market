// ProductList.jsx
import ProductCard from "./ProductCard";
function ProductList({ produits, favoris, onToggleFavori, onDetails, onReset }) {
  if (produits.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "30px" }}>
        <p>Aucun produit ne correspond à votre recherche</p>
        <button onClick={onReset}>Réinitialiser les filtres</button>
      </div>
    );
  }
  return (
    <div className="grille">
      {produits.map(p => (
        <ProductCard key={p.id} produit={p} estFavori={favoris.includes(p.id)} onToggleFavori={() => onToggleFavori(p.id)} onDetails={() => onDetails(p)} />
      ))}
    </div>
  );
}
export default ProductList;
