import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  CircularProgress,
} from "@mui/material";

const CatalogPage = ({ addToCart }) => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Mock fetch – à remplacer par ton API
    setTimeout(() => {
      setProducts([
        {
          id: 1,
          name: "iPhone 15 Pro",
          price: 1299,
          image:
            "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309?wid=940&hei=1112&fmt=png-alpha&.v=1692829098654",
        },
        {
          id: 2,
          name: "Samsung S24 Ultra",
          price: 1199,
          image:
            "https://images.samsung.com/is/image/samsung/p6pim/ae/2401/gallery/ae-galaxy-s24-ultra-s928-sm-s928bztfmea-539642143?$650_519_PNG$",
        },
        {
          id: 3,
          name: "PlayStation 5",
          price: 499,
          image:
            "https://m.media-amazon.com/images/I/51iwN8IcDSL._AC_SL1500_.jpg",
        },
      ]);
      setLoading(false);
    }, 900);
  }, []);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 6 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Catalogue
      </Typography>

      <Grid container spacing={3}>
        {products.map((prod) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={prod.id}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
              <CardMedia
                component="img"
                image={prod.image}
                alt={prod.name}
                height="240"
                sx={{ objectFit: "contain", p: 2 }}
              />

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" fontWeight="600">
                  {prod.name}
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  {prod.price} €
                </Typography>
              </CardContent>

              <CardActions>
                <Button
                  size="small"
                  variant="outlined"
                  href={`/product/${prod.id}`}
                >
                  Détails
                </Button>

                <Button
                  size="small"
                  variant="contained"
                  onClick={() => addToCart(prod)}
                >
                  Ajouter
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CatalogPage;
