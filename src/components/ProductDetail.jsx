import styles from "./ProductDetail.module.css";
function ProductDetail({ produit, estFavori, onToggleFavori, onFermer }) {
  const dispoStyle = produit.stock === 0 ? { color: "red" } : { color: "green" };
  return (
    <div className={styles.overlay}>
      <div className={styles.panneau}>
        <h2>{produit.name}</h2>
        <p>{produit.description}</p>
        <p>Origine : {produit.origin}</p>
        <p>Catégorie : {produit.category}</p>
        <p>Prix : <b>{produit.price} DH</b></p>
        <p>Note : ⭐ {produit.rating}</p>
        <p style={dispoStyle}>{produit.stock === 0 ? "Rupture de stock" : `Disponible : ${produit.stock} en stock`}</p>
        <button onClick={onToggleFavori}>{estFavori ? "❤️ Retirer des favoris" : "🤍 Ajouter aux favoris"}</button>{" "}
        <button onClick={onFermer}>Fermer</button>
      </div>
    </div>
  );
}
export default ProductDetail;