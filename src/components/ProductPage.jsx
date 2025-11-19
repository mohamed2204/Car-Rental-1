// src/components/ProductPage.jsx
import {
  Box,
  Grid,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";

import { useState } from "react";
// import Lightbox from "react-image-lightbox";
// import "react-image-lightbox/style.css";
import { products } from "../data/products";
import { useParams } from "react-router-dom";

export default function ProductPage({ addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [isOpen, setIsOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Images de démonstration (tu peux ajouter plus d’images par produit)
  const images = [
    product.image,
    "https://images.unsplash.com/photo-1575201647632-45fae95c9ce4",
    "https://images.unsplash.com/photo-1531995811006-35cb42e1a022",
    // "https://via.placeholder.com/400?text=Image+2",
    // "https://via.placeholder.com/400?text=Image+3",
  ];

  // Auto-play carousel
  useState(() => {
    console.log("carouselIndex : " + carouselIndex);
    const interval = setInterval(() => {
      setCarouselIndex((i) => (i + 1) % images.length);
      setSelectedImage(images[(carouselIndex + 1) % images.length]);
    }, 3000);
    return () => clearInterval(interval);
  }, [carouselIndex]);

  // Produits similaires (même catégorie)
  const similar = products.filter(
    // (p) => p.category === product.category && p.id !== product.id
    (p) => p.product_category_id === product.product_category_id && p.id !== product.id
  );

  return (
    <Box p={3}>
      <Grid container spacing={4}>
        {/* Images */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              image={selectedImage}
              alt={product.title}
              sx={{ cursor: "pointer", width: 60, height: 60 }}
              onClick={() => setIsOpen(true)}
            />
          </Card>

          {/* Miniatures */}
          <Box display="flex" gap={1} mt={2}>
            {images.map((img, i) => (
              <Card
                key={i}
                sx={{
                  width: 160,
                  height: 160,
                  cursor: "pointer",
                  border: selectedImage === img ? "2px solid #1976d2" : "none",
                }}
                onClick={() => setSelectedImage(img)}
              >
                <CardMedia
                  component="img"
                  image={img}
                  alt={`Thumbnail ${i}`}
                  sx={{ width: "100%", height: "100%" }}
                />
              </Card>
            ))}
          </Box>

          {/* Lightbox fullscreen */}
          {/* {isOpen && (
            <Lightbox
              mainSrc={selectedImage}
              onCloseRequest={() => setIsOpen(false)}
              nextSrc={images[(images.indexOf(selectedImage) + 1) % images.length]}
              prevSrc={
                images[
                  (images.indexOf(selectedImage) + images.length - 1) %
                    images.length
                ]
              }
              onMovePrevRequest={() =>
                setSelectedImage(
                  images[
                    (images.indexOf(selectedImage) + images.length - 1) %
                      images.length
                  ]
                )
              }
              onMoveNextRequest={() =>
                setSelectedImage(
                  images[(images.indexOf(selectedImage) + 1) % images.length]
                )
              }
            />
          )} */}
        </Grid>

        {/* Infos produit */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>
            {product.title}
          </Typography>
          <Typography variant="h5" color="primary" gutterBottom>
            {product.price} MAD
          </Typography>
          <Typography variant="body1" gutterBottom>
            Catégorie : {product.product_category.name}
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => addToCart(product)}
          >
            Ajouter au panier
          </Button>

          {/* Produits similaires */}
          {similar.length > 0 && (
            <Box mt={5}>
              <Typography variant="h6" gutterBottom>
                Produits similaires
              </Typography>
              <Grid container spacing={2}>
                {similar.map((p) => (
                  <Grid item xs={6} sm={4} md={4} key={p.id}>
                    <Card
                      sx={{
                        width: 160,
                        height: 160,
                        cursor: "pointer",
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="100px"
                        width="100px"
                        image={p.image}
                        alt={p.title}
                      />
                      <CardContent>
                        <Typography variant="body2">{p.title}</Typography>
                        <Typography variant="subtitle2" color="primary">
                          {p.price} MAD
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
