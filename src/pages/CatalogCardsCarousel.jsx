/* slick-carousel styles */
/* Dans App.jsx ou CatalogCardsCarousel.jsx */
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import React, { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Chip,
  Grid,
  Box,
} from "@mui/material";
import Slider from "react-slick";

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    title: "iPhone 15 Pro",
    price: 1099,
    category: "Smartphone",
    brand: "Apple",
    images: [
      "/img/iphone15-1.jpg",
      "/img/iphone15-2.jpg",
      "/img/iphone15-3.jpg",
    ],
  },
  {
    id: 2,
    title: "Samsung S24 Ultra",
    price: 1199,
    category: "Smartphone",
    brand: "Samsung",
    images: ["/img/s24-1.jpg", "/img/s24-2.jpg"],
  },
  {
    id: 3,
    title: "MacBook Air M3",
    price: 1499,
    category: "Laptop",
    brand: "Apple",
    images: ["/img/macbook-1.jpg", "/img/macbook-2.jpg", "/img/macbook-3.jpg"],
  },
];

export default function CatalogCardsCarousel({ addToCart }) {
  const [filters, setFilters] = useState({
    category: "All",
    brand: "All",
    minPrice: "",
    maxPrice: "",
    search: "",
  });

  const filteredProducts = useMemo(() => {
    let list = [...SAMPLE_PRODUCTS];

    if (filters.category !== "All") list = list.filter(p => p.category === filters.category);
    if (filters.brand !== "All") list = list.filter(p => p.brand === filters.brand);
    if (filters.minPrice) list = list.filter(p => p.price >= Number(filters.minPrice));
    if (filters.maxPrice) list = list.filter(p => p.price <= Number(filters.maxPrice));
    if (filters.search) list = list.filter(p => p.title.toLowerCase().includes(filters.search.toLowerCase()));

    return list;
  }, [filters]);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <Box className="p-6">
      <Typography variant="h4" className="mb-6 font-bold">Catalogue Produits</Typography>

      <Grid container spacing={3}>
        {filteredProducts.map(product => (
          <Grid key={product.id} item xs={12} sm={6} md={4} lg={3}>
            <Card className="rounded-xl shadow hover:shadow-xl transition">
              <Slider {...sliderSettings}>
                {product.images.map((img, i) => (
                  <Box key={i} component="img"
                       src={img}
                       alt={product.title}
                       sx={{ width: "100%", height: 200, objectFit: "contain" }}
                  />
                ))}
              </Slider>

              <CardContent>
                <Typography variant="h6">{product.title}</Typography>
                <Typography className="font-bold mt-2 text-blue-600 dark:text-blue-300">
                  {product.price} €
                </Typography>

                <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                  <Chip label={product.category} size="small" />
                  <Chip label={product.brand} size="small" color="primary" />
                </Box>
              </CardContent>

              <CardActions>
                <Button variant="contained" fullWidth onClick={() => addToCart(product)}>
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
