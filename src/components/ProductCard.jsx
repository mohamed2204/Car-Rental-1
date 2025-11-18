// src/components/ProductCard.jsx
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  Rating,
} from "@mui/material";

export default function ProductCard({ product, addToCart }) {
  return (
    <Card sx={{ maxWidth: 300, borderRadius: 3, overflow: "hidden" }}>
      <CardMedia
        component="img"
        height="180"
        image={product.image}
        alt={product.title}
      />

      <CardContent>
        <Typography variant="h6" gutterBottom noWrap>
          {product.title}
        </Typography>

        <Rating value={product.rating} precision={0.1} readOnly size="small" />

        <Typography variant="h6" color="primary" mt={1}>
          {product.price} MAD
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Catégorie : {product.category}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          variant="contained"
          fullWidth
          onClick={() => addToCart(product)}
        >
          Ajouter au panier
        </Button>
      </CardActions>
    </Card>
  );
}

// import { Link } from "react-router-dom";

// export default function ProductCard({ product }) {
//   return (
//     <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
//       <div style={{
//         border: "1px solid #ddd",
//         padding: "10px",
//         borderRadius: "8px",
//         textAlign: "center"
//       }}>
//         <img 
//           src={product.image}
//           alt={product.name}
//           style={{ width: "100%", borderRadius: "8px" }}
//         />
//         <h3>{product.name}</h3>
//         <p>{product.price} €</p>
//       </div>
//     </Link>
//   );
// }
