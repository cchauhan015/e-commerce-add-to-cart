import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProductTable from "./components/ProductTable";
import Checkout from "./components/pages/Checkout";
import CartDrawer from "./components/CartDrawer";

import { Button } from "primereact/button";
import { Badge } from "primereact/badge";
import { loadTheme } from "./theme";
import { useCart } from "./components/context/CartContext";
import OrderSuccess from "./components/pages/OrderSuccess";

const App = () => {
  const { cartCount } = useCart();
  const [cartVisible, setCartVisible] = useState(false);

  // 🌙 System theme
  const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const [darkMode, setDarkMode] = useState(getSystemTheme);

  useEffect(() => {
    loadTheme(darkMode ? "lara-dark-blue" : "lara-light-blue");
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className={darkMode ? "dark" : ""}>

        {/* 🔝 HEADER */}
        <div className="flex justify-content-between align-items-center p-3">
          <h3>🛍 Product Store</h3>

          <div className="flex align-items-center gap-3">
            <i
              className="pi pi-shopping-cart p-overlay-badge text-2xl cursor-pointer"
              onClick={() => setCartVisible(true)}
            >
              <Badge value={cartCount} severity="danger" />
            </i>

            <Button
              icon={darkMode ? "pi pi-sun" : "pi pi-moon"}
              label={darkMode ? "Light" : "Dark"}
              onClick={() => setDarkMode(!darkMode)}
              outlined
            />
          </div>
        </div>

        {/* 🛒 CART DRAWER */}
        <CartDrawer
          visible={cartVisible}
          onHide={() => setCartVisible(false)}
        />

        {/* 🧭 ROUTES (v6 ONLY) */}
        <Routes>
          <Route path="/" element={<ProductTable setCartVisible={setCartVisible} />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<OrderSuccess />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
};

export default App;
