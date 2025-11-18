export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Rechercher un produit..."
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        width: "100%",
        padding: "10px",
        marginBottom: "20px",
        borderRadius: "8px",
        border: "1px solid #ccc"
      }}
    />
  );
}
