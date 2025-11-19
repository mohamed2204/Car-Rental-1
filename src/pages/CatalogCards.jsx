import React, { useState, useMemo } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Chip,
  TextField,
  MenuItem,
  Grid,
  Box,
  Typography,
} from "@mui/material";

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    title: "iPhone 15 Pro",
    price: 1099,
    category: "Smartphone",
    brand: "Apple",
    image: "/img/iphone15.jpg",
  },
  {
    id: 2,
    title: "Samsung S24 Ultra",
    price: 1199,
    category: "Smartphone",
    brand: "Samsung",
    image: "/img/s24.jpg",
  },
  {
    id: 3,
    title: "Macbook Air M3",
    price: 1499,
    category: "Laptop",
    brand: "Apple",
    image: "/img/macbook.jpg",
  },
];

const CATEGORIES = ["All", "Smartphone", "Laptop", "TV"];
const BRANDS = ["All", "Apple", "Samsung", "Sony"];

export default function CatalogCards({ addToCart }) {
  const [filters, setFilters] = useState({
    category: "All",
    brand: "All",
    minPrice: "",
    maxPrice: "",
    search: "",
    sort: "none",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredProducts = useMemo(() => {
    let list = [...SAMPLE_PRODUCTS];

    if (filters.category !== "All") {
      list = list.filter((p) => p.category === filters.category);
    }
    if (filters.brand !== "All") {
      list = list.filter((p) => p.brand === filters.brand);
    }
    if (filters.minPrice) {
      list = list.filter((p) => p.price >= Number(filters.minPrice));
    }
    if (filters.maxPrice) {
      list = list.filter((p) => p.price <= Number(filters.maxPrice));
    }
    if (filters.search) {
      list = list.filter((p) =>
        p.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    if (filters.sort === "priceDesc") list.sort((a, b) => b.price - a.price);

    return list;
  }, [filters]);

  return (
    <Box className="p-6">
      <Typography variant="h4" className="mb-6 font-bold">
        Catalogue Produits
      </Typography>

      {/* --------------------- FILTRES ------------------------ */}
      <Grid container spacing={2} className="mb-6">
        <Grid item xs={12} sm={4} md={2}>
          <TextField select label="Catégorie" name="category" fullWidth size="small"
            value={filters.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} sm={4} md={2}>
          <TextField select label="Marque" name="brand" fullWidth size="small"
            value={filters.brand} onChange={handleChange}>
            {BRANDS.map((b) => (
              <MenuItem key={b} value={b}>{b}</MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={6} sm={2}>
          <TextField
            label="Prix min"
            name="minPrice"
            type="number"
            size="small"
            fullWidth
            value={filters.minPrice}
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={6} sm={2}>
          <TextField
            label="Prix max"
            name="maxPrice"
            type="number"
            size="small"
            fullWidth
            value={filters.maxPrice}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={4} md={3}>
          <TextField
            label="Recherche"
            name="search"
            size="small"
            fullWidth
            value={filters.search}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={4} md={3}>
          <TextField select label="Tri" name="sort" fullWidth size="small"
            value={filters.sort} onChange={handleChange}>
            <MenuItem value="none">Aucun</MenuItem>
            <MenuItem value="priceAsc">Prix croissant</MenuItem>
            <MenuItem value="priceDesc">Prix décroissant</MenuItem>
          </TextField>
        </Grid>
      </Grid>

      {/* --------------------- CARDS ------------------------ */}
      <Grid container spacing={3}>
        {filteredProducts.map((p) => (
          <Grid key={p.id} item xs={12} sm={6} md={4} lg={3}>
            <Card className="hover:shadow-xl transition rounded-xl">
              <CardMedia
                component="img"
                height="200"
                image={p.image}
                alt={p.title}
                className="object-cover"
              />
              <CardContent>
                <Typography variant="h6">{p.title}</Typography>

                <Typography className="font-bold mt-2 text-blue-600 dark:text-blue-300">
                  {p.price} €
                </Typography>

                <div className="flex gap-2 mt-2">
                  <Chip label={p.category} size="small" />
                  <Chip label={p.brand} size="small" color="primary" />
                </div>
              </CardContent>

              <CardActions>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => addToCart(p)}
                >
                  Ajouter au Panier
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}

        {filteredProducts.length === 0 && (
          <Typography className="text-center w-full mt-10 opacity-70">
            Aucun produit trouvé.
          </Typography>
        )}
      </Grid>
    </Box>
  );
}
