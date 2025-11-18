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
  Box
} from "@mui/material";

import { Menu as MenuIcon, ShoppingCart, Brightness4, Brightness7 } from "@mui/icons-material";
import { useState } from "react";

export default function Header({ cartCount, mode, toggleTheme }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const openUserMenu = Boolean(anchorEl);

  return (
    <>
      <AppBar position="sticky" elevation={4}>
        <Toolbar>

          {/* Mobile menu button */}
          <IconButton
            color="inherit"
            edge="start"
            sx={{ mr: 2, display: { md: "none" } }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            My Catalog
          </Typography>

          {/* Desktop navigation */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3, mr: 3 }}>
            <Typography sx={{ cursor: "pointer" }}>Accueil</Typography>
            <Typography sx={{ cursor: "pointer" }}>Produits</Typography>
            <Typography sx={{ cursor: "pointer" }}>Contact</Typography>
          </Box>

          {/* Dark mode toggle */}
          <IconButton color="inherit" onClick={toggleTheme} sx={{ mr: 1 }}>
            {mode === "dark" ? <Brightness7 /> : <Brightness4 />}
          </IconButton>

          {/* Cart */}
          <IconButton color="inherit">
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCart />
            </Badge>
          </IconButton>

          {/* User avatar */}
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ ml: 2 }}>
            <Avatar src="" />
          </IconButton>

          {/* User menu */}
          <Menu
            open={openUserMenu}
            anchorEl={anchorEl}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem>Profil</MenuItem>
            <MenuItem>Paramètres</MenuItem>
            <MenuItem>Déconnexion</MenuItem>
          </Menu>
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
