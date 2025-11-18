// src/components/ProductList.jsx
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Slider,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  Skeleton,
} from "@mui/material";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { products as data } from "../data/products";

export default function ProductList({ addToCart }) {
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [page, setPage] = useState(1);

  const itemsPerPage = 6;

  useEffect(() => {
    setTimeout(() => setLoading(false), 700); // Animation Skeleton
  }, []);

  const categories = ["all", ...new Set(data.map((p) => p.category))];

  const filtered = data.filter((p) => {
    return (
      p.title.toLowerCase().includes(query.toLowerCase()) &&
      (category === "all" || p.category === category) &&
      p.price <= maxPrice
    );
  });

  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <Box p={3}>

      {/* 🔍 Filtres */}
      <Box
        display="flex"
        gap={3}
        flexWrap="wrap"
        mb={4}
        alignItems="center"
      >
        {/* Recherche */}
        <TextField
          label="Recherche..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ minWidth: 250 }}
        />

        {/* Catégorie */}
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Catégorie</InputLabel>
          <Select
            value={category}
            label="Catégorie"
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <MenuItem value={cat} key={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Prix max */}
        <Box width={260}>
          <Box mb={1}>Prix Max : {maxPrice} MAD</Box>
          <Slider
            value={maxPrice}
            min={0}
            max={5000}
            step={50}
            onChange={(e, val) => setMaxPrice(val)}
          />
        </Box>
      </Box>

      {/* 🛒 Grid produits */}
      <Grid container spacing={3}>
        {loading
          ? [...Array(6)].map((_, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Skeleton variant="rectangular" height={260} />
              </Grid>
            ))
          : paginated.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <ProductCard product={product} addToCart={addToCart} />
              </Grid>
            ))}
      </Grid>

      {/* Pagination */}
      <Box mt={4} display="flex" justifyContent="center">
        <Pagination
          count={Math.ceil(filtered.length / itemsPerPage)}
          page={page}
          onChange={(e, p) => setPage(p)}
          color="primary"
        />
      </Box>
    </Box>
  );
}
