import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Avatar,
  Stack,
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

const CatalogDataGrid = ({ addToCart }) => {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);

  // Mock API
  useEffect(() => {
    setTimeout(() => {
      setProducts([
        {
          id: 1,
          name: "iPhone 15 Pro",
          price: 1299,
          category: "Smartphones",
          brand: "Apple",
          image:
            "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309?wid=400",
        },
        {
          id: 2,
          name: "Samsung S24 Ultra",
          price: 1199,
          category: "Smartphones",
          brand: "Samsung",
          image:
            "https://images.samsung.com/is/image/samsung/p6pim/ae/2401/gallery/ae-galaxy-s24-ultra-s928-sm-s928bztfmea-539642143?$400_400_PNG$",
        },
        {
          id: 3,
          name: "PlayStation 5",
          price: 499,
          category: "Gaming",
          brand: "Sony",
          image:
            "https://m.media-amazon.com/images/I/51iwN8IcDSL._AC_SL1500_.jpg",
        },
      ]);
      setLoading(false);
    }, 900);
  }, []);

  // Filter
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Columns definition for DataGrid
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
    {
      field: "name",
      headerName: "Produit",
      width: 220,
    },
    {
      field: "brand",
      headerName: "Marque",
      width: 130,
    },
    {
      field: "category",
      headerName: "Catégorie",
      width: 160,
    },
    {
      field: "price",
      headerName: "Prix (€)",
      width: 120,
      type: "number",
    },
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
        Catalogue (DataGrid)
      </Typography>

      {/* Search bar */}
      <Box sx={{ mb: 2, maxWidth: 360 }}>
        <TextField
          fullWidth
          label="Rechercher un produit…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>

      <DataGrid
        rows={filtered}
        columns={columns}
        loading={loading}
        pageSizeOptions={[5, 10, 20]}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
        }}
        autoHeight
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default CatalogDataGrid;
