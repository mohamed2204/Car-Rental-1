import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Catalog from "./pages/Catalog";
import ProductDetails from "./components/ProductDetails";
import { CartProvider } from "./contexts/CartContext";
import DarkModeToggle from "./components/DarkModeToggle";
import { useRef, useState } from "react";
import MainLayout from "./layout/MainLayout";
import CartDrawer from "./components/CartDrawer";

const App = () => {
  const [openCart, setOpenCart] = useState(false);
  const cartBtnRef = useRef();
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
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
          <MainLayout rightControls={
            <>
              <DarkModeToggle />
              <button ref={cartBtnRef} onClick={() => setOpenCart(true)} className="bg-blue-600 text-white px-3 py-2 rounded flex items-center gap-2">
                Panier
              </button>
            </>
          }>
            <Routes>
              <Route path="/" element={<Catalog onOpenCart={() => setOpenCart(true)} />} />
              <Route path="/product/:id" element={<ProductDetails onOpenCart={() => setOpenCart(true)} cartBtnRef={cartBtnRef} />} />
            </Routes>
          </MainLayout>

          <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;
