// import React from "react";
// import { CssBaseline, ThemeProvider } from "@mui/material";
// import { useRef, useState, useEffect } from "react";
// import Header from "./components/Header";
// import ProductPage from "./components/ProductPage";
// import { createAppTheme } from "./theme";
// import CartDrawer from "./components/CartDrawer";

// const App = () => {
//   // const [openCart, setOpenCart] = useState(false);
//   // const cartBtnRef = useRef();

//   const [mode, setMode] = useState(() => {
//     return localStorage.getItem("theme") || "light";
//   });

//   const [cart, setCart] = useState(() => {
//     return JSON.parse(localStorage.getItem("cart")) || [];
//   });

//   const [cartOpen, setCartOpen] = useState(false);

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const toggleTheme = () => {
//     const newMode = mode === "light" ? "dark" : "light";
//     setMode(newMode);
//     localStorage.setItem("theme", newMode);
//   };

//   const addToCart = (prod) => {
//     setCart((prev) => {
//       const existing = prev.find((p) => p.id === prod.id);
//       if (existing) {
//         return prev.map((p) =>
//           p.id === prod.id ? { ...p, qty: p.qty + 1 } : p
//         );
//       }
//       return [...prev, { ...prod, qty: 1 }];
//     });
//   };

//   const updateQty = (id, qty) => {
//     if (qty <= 0) {
//       removeItem(id);
//       return;
//     }
//     setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
//   };

//   const removeItem = (id) => {
//     setCart((prev) => prev.filter((p) => p.id !== id));
//   };

//   const theme = createAppTheme(mode);

//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />

//       <Header
//         cartCount={cart.reduce((s, p) => s + p.qty, 0)}
//         mode={mode}
//         toggleTheme={toggleTheme}
//         openCart={() => setCartOpen(true)}
//       />

//       <ProductPage productId={1} addToCart={addToCart} />

//       <CartDrawer
//         open={cartOpen}
//         onClose={() => setCartOpen(false)}
//         cart={cart}
//         updateQty={updateQty}
//         removeItem={removeItem}
//       />
//     </ThemeProvider>
//   );
// };

// export default App;
import React from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import CartDrawer from "./components/CartDrawer";
import { createAppTheme } from "./theme";

// Pages
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import CatalogPage from "./pages/CatalogPage";
import CatalogDataGrid from "./pages/CatalogDataGrid";
import CatalogDataGridFilters from "./pages/CatalogDataGridFilters";
import ProductPage from "./components/ProductPage";
import NotFound from "./pages/NotFound";

import { useState, useEffect } from "react";

const App = () => {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const toggleTheme = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    localStorage.setItem("theme", newMode);
  };

  const addToCart = (prod) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === prod.id);
      if (existing) {
        return prev.map((p) =>
          p.id === prod.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...prod, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeItem(id);
      return;
    }
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const theme = createAppTheme(mode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <Header
          cartCount={cart.reduce((s, p) => s + p.qty, 0)}
          mode={mode}
          toggleTheme={toggleTheme}
          openCart={() => setCartOpen(true)}
        />

        <Routes>
          <Route path="/" element={<CatalogPage addToCart={addToCart} />} />
          <Route
            path="/catalog"
            element={<CatalogDataGridFilters addToCart={addToCart} />}
          />
          <Route
            path="/CatalogPage"
            element={<CatalogPage addToCart={addToCart} />}
          />
          <Route
            path="/product/:id"
            element={<ProductPage addToCart={addToCart} />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>

        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          updateQty={updateQty}
          removeItem={removeItem}
        />
      </BrowserRouter>
    </ThemeProvider>
  );
  // return (
  //   <ThemeProvider theme={theme}>
  //     <CssBaseline />

  //     <Header
  //       cartCount={cart.reduce((s, p) => s + p.qty, 0)}
  //       mode={mode}
  //       toggleTheme={toggleTheme}
  //       openCart={() => setCartOpen(true)}
  //     />

  //     {/* ROUTING */}
  //     <Routes>
  //       <Route path="/" element={<ProductPage addToCart={addToCart} />} />
  //       <Route path="/catalogue" element={<Catalog onOpenCart={() => setCartOpen(true)} />} />

  //       <Route
  //         path="/product/:id"
  //         element={<ProductPage addToCart={addToCart} />}
  //       />

  //       <Route path="*" element={<NotFound />} />
  //     </Routes>

  //     <CartDrawer
  //       open={cartOpen}
  //       onClose={() => setCartOpen(false)}
  //       cart={cart}
  //       updateQty={updateQty}
  //       removeItem={removeItem}
  //     />
  //   </ThemeProvider>
  // );
};

export default App;
