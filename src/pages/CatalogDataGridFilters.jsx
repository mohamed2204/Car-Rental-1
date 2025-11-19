import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Avatar,
  Stack,
  MenuItem,
  Grid,
  Slider,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

const CatalogDataGridFilters = ({ addToCart }) => {
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState([0, 2000]);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      const data = [
        {
          id: 1,
          name: "iPhone 15 Pro",
          price: 1299,
          category: "Smartphones",
          brand: "Apple",
          image: "https://store.storeimages.cdn-apple.com/is/iphone-15-pro...",
        },
        {
          id: 2,
          name: "Samsung S24 Ultra",
          price: 1199,
          category: "Smartphones",
          brand: "Samsung",
          image: "https://images.samsung.com/is/...",
        },
        {
          id: 3,
          name: "PlayStation 5",
          price: 499,
          category: "Gaming",
          brand: "Sony",
          image: "https://m.media-amazon.com/images/I/51iwN8IcDSL.jpg",
        },
        {
          id: 4,
          name: "MacBook Air M3",
          price: 1899,
          category: "Laptops",
          brand: "Apple",
          image: "https://store.storeimages.cdn-apple.com/is/macbook-air...",
        },
      ];

      setProducts(data);
      setLoading(false);
    }, 900);
  }, []);

  // Extract dynamic values
  const categories = [...new Set(products.map((p) => p.category))];
  const brands = [...new Set(products.map((p) => p.brand))];

  // FILTER LOGIC
  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());

    const matchCategory = category ? p.category === category : true;
    const matchBrand = brand ? p.brand === brand : true;
    const matchPrice = p.price >= price[0] && p.price <= price[1];

    return matchSearch && matchCategory && matchBrand && matchPrice;
  });

  // DataGrid Columns
  const columns = [
    {
      field: "image",
      headerName: "Image",
      width: 100,
      renderCell: (params) => (
        <Avatar
          src={params.row.image}
          variant="rounded"
          sx={{ width: 56, height: 56 }}
        />
      ),
      sortable: false,
      filterable: false,
    },
    { field: "name", headerName: "Produit", width: 200 },
    { field: "brand", headerName: "Marque", width: 140 },
    { field: "category", headerName: "Catégorie", width: 150 },
    { field: "price", headerName: "Prix (€)", width: 120, type: "number" },
    {
      field: "actions",
      headerName: "Actions",
      width: 220,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            size="small"
            href={`/product/${params.row.id}`}
          >
            Voir
          </Button>
          <Button
            variant="contained"
            size="small"
            onClick={() => addToCart(params.row)}
          >
            Ajouter
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Catalogue — Filtres Avancés
      </Typography>

      {/* FILTERS */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        {/* Search */}
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Rechercher…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Grid>

        {/* Category */}
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            select
            label="Catégorie"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="">Toutes</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* Brand */}
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            select
            label="Marque"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          >
            <MenuItem value="">Toutes</MenuItem>
            {brands.map((b) => (
              <MenuItem key={b} value={b}>
                {b}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* Price Range */}
        <Grid item xs={12} md={3}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Prix : {price[0]}€ — {price[1]}€
          </Typography>
          <Slider
            value={price}
            min={0}
            max={2500}
            step={50}
            onChange={(e, val) => setPrice(val)}
          />
        </Grid>
      </Grid>

      {/* RESET BUTTON */}
      <Button
        variant="outlined"
        color="secondary"
        sx={{ mb: 2 }}
        onClick={() => {
          setSearch("");
          setCategory("");
          setBrand("");
          setPrice([0, 2000]);
        }}
      >
        Réinitialiser les filtres
      </Button>

      {/* DATA GRID */}
      <DataGrid
        rows={filtered}
        columns={columns}
        loading={loading}
        pageSizeOptions={[5, 10, 20]}
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
        autoHeight
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default CatalogDataGridFilters;
