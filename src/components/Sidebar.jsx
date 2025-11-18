// src/components/Sidebar.jsx
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Collapse,
  ListItemIcon,
  Box,
  IconButton,
  Typography,
} from "@mui/material";

import {
  ExpandLess,
  ExpandMore,
  Home,
  Category,
  ShoppingCart,
  Settings,
} from "@mui/icons-material";

import { useState } from "react";

export default function Sidebar({ open, onClose }) {
  const [openCategory, setOpenCategory] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);

  const handleToggleCategory = () => setOpenCategory(!openCategory);
  const handleToggleSettings = () => setOpenSettings(!openSettings);

  return (
    <Drawer open={open} onClose={onClose} >
      <Box sx={{ width: 260 }} role="presentation">
        <Box p={2}>
          <Typography variant="h6">Navigation</Typography>
        </Box>

        <List>

          {/* Accueil */}
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <Home />
              </ListItemIcon>
              <ListItemText primary="Accueil" />
            </ListItemButton>
          </ListItem>

          {/* Catégories (multi-niveau) */}
          <ListItem disablePadding>
            <ListItemButton onClick={handleToggleCategory}>
              <ListItemIcon>
                <Category />
              </ListItemIcon>
              <ListItemText primary="Produits" />
              {openCategory ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
          </ListItem>
          <Collapse in={openCategory} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItem disablePadding sx={{ pl: 4 }}>
                <ListItemButton>
                  <ListItemText primary="Smartphones" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding sx={{ pl: 4 }}>
                <ListItemButton>
                  <ListItemText primary="Audio" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding sx={{ pl: 4 }}>
                <ListItemButton>
                  <ListItemText primary="Accessoires" />
                </ListItemButton>
              </ListItem>
            </List>
          </Collapse>

          {/* Panier */}
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <ShoppingCart />
              </ListItemIcon>
              <ListItemText primary="Panier" />
            </ListItemButton>
          </ListItem>

          {/* Paramètres (multi-niveau) */}
          <ListItem disablePadding>
            <ListItemButton onClick={handleToggleSettings}>
              <ListItemIcon>
                <Settings />
              </ListItemIcon>
              <ListItemText primary="Paramètres" />
              {openSettings ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
          </ListItem>
          <Collapse in={openSettings} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItem disablePadding sx={{ pl: 4 }}>
                <ListItemButton>
                  <ListItemText primary="Profil" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding sx={{ pl: 4 }}>
                <ListItemButton>
                  <ListItemText primary="Préférences" />
                </ListItemButton>
              </ListItem>
            </List>
          </Collapse>

        </List>
      </Box>
    </Drawer>
  );
}

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link, useLocation } from "react-router-dom";

// export default function Sidebar({ isOpen, toggle }) {
//   const [openMenu, setOpenMenu] = useState(null);
//   const location = useLocation();

//   const menus = [
//     {
//       label: "Catalogue",
//       icon: "📦",
//       path: "/"
//     },
//     {
//       label: "Catégories",
//       icon: "🗂️",
//       children: [
//         { label: "Smartphones", path: "/category/Smartphone" },
//         { label: "Laptops", path: "/category/Laptop" },
//         { label: "TV", path: "/category/TV" }
//       ]
//     },
//     {
//       label: "Comptes",
//       icon: "👤",
//       children: [
//         { label: "Profil", path: "/profile" },
//         { label: "Historique", path: "/orders" }
//       ]
//     }
//   ];

//   const toggleMenu = (i) => {
//     setOpenMenu(openMenu === i ? null : i);
//   };

//   return (
//     <div>
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40 md:hidden"
//           onClick={toggle}
//         ></div>
//       )}

//       <motion.aside
//         initial={{ x: -250 }}
//         animate={{ x: isOpen ? 0 : -250 }}
//         transition={{ duration: 0.25 }}
//         className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 shadow-lg z-50 p-4 overflow-y-auto"
//       >
//         <h2 className="text-xl font-bold mb-6 dark:text-white">📘 Menu</h2>

//         <ul className="space-y-3">
//           {menus.map((menu, i) => (
//             <li key={i}>
//               {menu.children ? (
//                 <>
//                   <button
//                     onClick={() => toggleMenu(i)}
//                     className="w-full flex justify-between items-center p-3 rounded hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-200"
//                   >
//                     <span>{menu.icon} {menu.label}</span>
//                     <span>{openMenu === i ? "▲" : "▼"}</span>
//                   </button>

//                   <AnimatePresence>
//                     {openMenu === i && (
//                       <motion.ul
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         className="ml-4 mt-2 space-y-2"
//                       >
//                         {menu.children.map((child, j) => (
//                           <li key={j}>
//                             <Link
//                               to={child.path}
//                               className={`block p-2 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-300 ${
//                                 location.pathname === child.path
//                                   ? "bg-gray-200 dark:bg-gray-700"
//                                   : ""
//                               }`}
//                               onClick={toggle}
//                             >
//                               {child.label}
//                             </Link>
//                           </li>
//                         ))}
//                       </motion.ul>
//                     )}
//                   </AnimatePresence>
//                 </>
//               ) : (
//                 <Link
//                   to={menu.path}
//                   className={`block p-3 rounded hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-200 ${
//                     location.pathname === menu.path
//                       ? "bg-gray-200 dark:bg-gray-700"
//                       : ""
//                   }`}
//                   onClick={toggle}
//                 >
//                   {menu.icon} {menu.label}
//                 </Link>
//               )}
//             </li>
//           ))}
//         </ul>
//       </motion.aside>
//     </div>
//   );
// }
