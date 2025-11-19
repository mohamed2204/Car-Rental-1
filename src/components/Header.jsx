// src/components/Header.jsx
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Box,
} from "@mui/material";

import {
  Menu as MenuIcon,
  ShoppingCart,
  Brightness4,
  Brightness7,
} from "@mui/icons-material";
import { useState } from "react";
import Sidebar from "./Sidebar";

import { Link } from "react-router-dom";

import { DarkMode, LightMode } from "@mui/icons-material";

export default function Header({ cartCount, mode, toggleTheme, openCart }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const openUserMenu = Boolean(anchorEl);

  // dans ton composant Header :
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <AppBar position="sticky">
        <Toolbar>
          {/* Remplace le Drawer mobile actuel par : */}
          <IconButton
            color="inherit"
            edge="start"
            sx={{ mr: 2, display: { md: "none" } }}
            onClick={() => setSidebarOpen(true)}
          >
            <MenuIcon />
          </IconButton>

          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          
          {/* Logo */}
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            My Catalog
          </Typography>
          {/* Desktop navigation */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3, mr: 3 }}>
            {/* <Typography sx={{ cursor: "pointer" }}>Accueil</Typography> */}
            <Link to="/">Accueil</Link>
            <Link to="/catalog">Catalogue</Link>
            <Link to="/catalog-carousel">catalog-carousel</Link>
            <Link to="/CatalogPage">Catalogue page</Link>
            <Typography sx={{ cursor: "pointer" }}>Produits</Typography>
            <Typography sx={{ cursor: "pointer" }}>Contact</Typography>
            
          </Box>
          <Menu
            open={openUserMenu}
            anchorEl={anchorEl}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem>Profil</MenuItem>
            <MenuItem>Paramètres</MenuItem>
            <MenuItem>Déconnexion</MenuItem>
          </Menu>
          {/* Dark mode */}
          <IconButton color="inherit" onClick={toggleTheme}>
            {mode === "light" ? <DarkMode /> : <LightMode />}
          </IconButton>

          {/* Panier */}
          <IconButton color="inherit" onClick={openCart}>
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCart />
            </Badge>
          </IconButton>
          {/* User avatar */}
          <IconButton
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ ml: 2 }}
          >
            <Avatar src="" />
          </IconButton>
        </Toolbar>
      </AppBar>
      {/* Mobile Drawer */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260 }} role="presentation">
          <List>
            {["Accueil", "Produits", "Contact"].map((text) => (
              <ListItem key={text}>
                <ListItemButton>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
