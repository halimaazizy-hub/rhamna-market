
// ProductCard.jsx
import styles from "./ProductCard.module.css";
function ProductCard({ produit, estFavori, onToggleFavori, onDetails }) {
  let stockStyle = { backgroundColor: "#dcfce7", color: "green" };
  let stockText = "En stock";
  if (produit.stock === 0) { stockStyle = { backgroundColor: "#fee2e2", color: "red" }; stockText = "Rupture"; }
  else if (produit.stock <= 5) { stockStyle = { backgroundColor: "#fef3c7", color: "#b45309" }; stockText = "Stock limité"; }

  return (
    <div className={styles.carte}>
      <h3>{produit.name}</h3>
      <p>{produit.category} - {produit.origin}</p>
      <p><b>{produit.price} DH</b> - ⭐ {produit.rating}</p>
      <span style={stockStyle}>{stockText} ({produit.stock})</span><br />
      <span>{produit.badge}</span><br /><br />
      <button onClick={onDetails}>Voir détails</button>{" "}
      <button onClick={onToggleFavori}>{estFavori ? "❤️ Retirer" : "🤍 Favori"}</button>
    </div>
  );
}
export default ProductCard;