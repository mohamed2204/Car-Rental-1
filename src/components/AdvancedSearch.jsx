export default function AdvancedSearch({
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  categories,
  brands
}) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "15px",
      marginBottom: "20px"
    }}>
      
      {/* Recherche textuelle */}
      <input
        type="text"
        placeholder="Recherche..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Catégories */}
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">Toutes catégories</option>
        {categories.map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      {/* Marques */}
      <select value={brand} onChange={e => setBrand(e.target.value)}>
        <option value="">Toutes marques</option>
        {brands.map(b => (
          <option key={b} value={b}>{b}</option>
        ))}
      </select>

      {/* Prix min */}
      <input
        type="number"
        placeholder="Prix min"
        value={minPrice}
        onChange={e => setMinPrice(e.target.value)}
      />

      {/* Prix max */}
      <input
        type="number"
        placeholder="Prix max"
        value={maxPrice}
        onChange={e => setMaxPrice(e.target.value)}
      />

    </div>
  );
}
