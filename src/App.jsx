import React from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { useRef, useState, useEffect } from "react";
import Header from "./components/Header";
import ProductPage from "./components/ProductPage";
import { createAppTheme } from "./theme";
import CartDrawer from "./components/CartDrawer";

const App = () => {
  const [openCart, setOpenCart] = useState(false);
  const cartBtnRef = useRef();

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
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty } : p))
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const theme = createAppTheme(mode);

  // return (
  //   <Router>
  //     <Layout />
  //     <Routes>
  //       <Route path='/' index element={<Home />} />
  //       <Route path='/login' element={<Login />} />
  //       <Route path='/register' element={<Register />} />
  //     </Routes>
  //   </Router>
  // )
  return (
    // <CartProvider>
    //   <Router>
    //     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    //       <header className="border-b bg-white dark:bg-gray-800 p-4">
    //         <div className="max-w-6xl mx-auto flex justify-between items-center">
    //           <h1 className="font-bold text-xl">Mon Catalogue</h1>
    //           <div className="flex items-center gap-3">
    //             <DarkModeToggle />
    //           </div>
    //         </div>
    //       </header>

    //       <main className="max-w-6xl mx-auto p-4">
    //         <Routes>
    //           <Route path="/" element={<Catalog />} />
    //           <Route path="/product/:id" element={<ProductDetails />} />
    //         </Routes>
    //       </main>
    //     </div>
    //   </Router>
    // </CartProvider>
    // <CartProvider>
    //   <Router>
    //     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    //       <MainLayout rightControls={
    //         <>
    //           <DarkModeToggle />
    //           <button ref={cartBtnRef} onClick={() => setOpenCart(true)} className="bg-blue-600 text-white px-3 py-2 rounded flex items-center gap-2">
    //             Panier
    //           </button>
    //         </>
    //       }>
    //         <Routes>
    //           <Route path="/" element={<Catalog onOpenCart={() => setOpenCart(true)} />} />
    //           <Route path="/product/:id" element={<ProductDetails onOpenCart={() => setOpenCart(true)} cartBtnRef={cartBtnRef} />} />
    //         </Routes>
    //       </MainLayout>

    //       <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
    //     </div>
    //   </Router>
    // </CartProvider>
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Header
        cartCount={cart.reduce((s, p) => s + p.qty, 0)}
        mode={mode}
        toggleTheme={toggleTheme}
        openCart={() => setCartOpen(true)}
      />
      {/* <main style={{ padding: 24 }}>
        <h1>Bienvenue dans le catalogue MUI</h1>
      </main> */}
      {/* <ProductList addToCart={addToCart} /> */}
      <ProductPage productId={1} addToCart={addToCart} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        removeItem={removeItem}
      />
      
    </ThemeProvider>
  );
};

export default App;
