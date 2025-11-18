import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div style={{
        border: "1px solid #ddd",
        padding: "10px",
        borderRadius: "8px",
        textAlign: "center"
      }}>
        <img 
          src={product.image}
          alt={product.name}
          style={{ width: "100%", borderRadius: "8px" }}
        />
        <h3>{product.name}</h3>
        <p>{product.price} €</p>
      </div>
    </Link>
  );
}
