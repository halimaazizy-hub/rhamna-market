function Footer({ totalCount }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3>🫒 RHAMNA MARKET — ISTA Benguerir</h3>
          <p>La boutique en ligne des produits du terroir de la province de Rhamna. Direct des coopératives vers chez vous.</p>
        </div>
        <div>
          <h4>Catégories</h4>
          <p>Terroir Rhamna</p>
          <p>Artisanat</p>
          <p>Épicerie Fine</p>
          <p>High-Tech & Bureau</p>
        </div>
        <div>
          <h4>Notre boutique</h4>
          <p>Total articles : <strong>{totalCount}</strong></p>
          <p>📍 ISTA Benguerir</p>
          <p>✉️ contact@rhamna-market.ma</p>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 RHAMNA MARKET — Total articles : {totalCount} | Projet TP React
      </div>
    </footer>
  );
}

export default Footer;