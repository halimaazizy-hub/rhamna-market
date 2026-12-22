function SearchFilterBar({
  categories,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onlyAvailable,
  onToggleAvailable,
  onlyFavorites,
  onToggleFavorites,
  onResetFilters
}) {
  return (
    <div className="filters-bar">

      {/* Recherche */}
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* Categories */}
      <div className="categories">
        <button
          onClick={() => onCategoryChange("Tous")}
          style={{
            backgroundColor: selectedCategory === "Tous" ? "#2e7d32" : "#eee",
            color: selectedCategory === "Tous" ? "white" : "black",
          }}
        >
          Tous
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            style={{
              backgroundColor: selectedCategory === cat ? "#2e7d32" : "#eee",
              color: selectedCategory === cat ? "white" : "black",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtres */}
      <label>
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={onToggleAvailable}
        />
        En stock uniquement
      </label>

      <label>
        <input
          type="checkbox"
          checked={onlyFavorites}
          onChange={onToggleFavorites}
        />
        Favoris uniquement
      </label>

      {/* Reset */}
      <button onClick={onResetFilters}>
        Reinitialiser
      </button>

    </div>
  );
}

export default SearchFilterBar;