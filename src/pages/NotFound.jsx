import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Box
      sx={{
        height: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        p: 3,
      }}
    >
      <Typography variant="h2" gutterBottom>
        404
      </Typography>

      <Typography variant="h5" gutterBottom>
        Page non trouvée
      </Typography>

      <Button variant="contained" component={Link} to="/">
        Retour à l’accueil
      </Button>
    </Box>
  );
};

export default NotFound;
