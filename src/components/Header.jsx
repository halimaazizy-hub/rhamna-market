function Header({ totalProducts, visibleCount, favoritesCount }) {
  return (
    <header className="header">
      <div className="header-top">
        <span>📍 Benguerir - Province Rhamna</span>
        <span>🚚 Livraison partout au Maroc</span>
      </div>

      <div className="header-main">
        <div className="logo">
         <img src="/imageslogo.png" alt="Rhamna Market" className="logo-img" />          <div>
            <h1>RHAMNA <span>MARKET</span></h1>
            <p>Bienvenue dans notre boutique</p>
          </div>
        </div>

        <nav className="nav">
          <a href="#" className="active">Accueil</a>
          <a href="#">Terroir</a>
          <a href="#">Artisanat</a>
          <a href="#">Épicerie</a>
        </nav>

        <div className="header-actions">
          <span className="header-stat">
            Produits : <strong>{visibleCount} / {totalProducts}</strong>
          </span>
          <button className="btn-fav">❤️ Favoris : {favoritesCount}</button>
          <button className="btn-cart">🛒 Panier : 0</button>
        </div>
      </div>
    </header>
  );
}

export default Header;