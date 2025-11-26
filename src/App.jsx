import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CollectionsPage from "./pages/CollectionsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AboutPage from "./pages/AboutPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminPage from "./pages/AdminPage";

import data from "./data/data";

function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : data;
  });


  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

 
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const login = (username, password) => {
    if (
      (username === "admin" && password === "123") ||
      (username === "shohrux" && password === "2000")
    ) {
      setUser({ username, isAdmin: true });
      return "admin";
    }

    if (username && password) {
      setUser({ username, isAdmin: false });
      return "user";
    }

    return false;
  };

  
  const logout = () => {
    setUser(null);
  };

  
  const addProduct = (newProduct) => {
    const updated = [...products, { ...newProduct, id: Date.now() }];
    setProducts(updated);
  };

  
  const updateProduct = (updatedProduct) => {
    const updated = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    setProducts(updated);
  };
  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  
  const addToCart = (product) => {
    const exist = cartItems.find((item) => item.id === product.id);
    if (exist) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  return (
    <Router>
      <div className="bg-[#0a0a0f] min-h-screen text-gray-100 flex flex-col">
        
        <Navbar
          user={user}
          logout={logout}
          cartItems={cartItems}
          isAdmin={user?.isAdmin}
        />

        
        <main className="flex-grow">
          <Routes>
            {/* 🏠 Главная */}
            <Route path="/" element={<HomePage />} />

            {/* 🛍 Коллекции */}
            <Route
              path="/collections"
              element={
                <CollectionsPage products={products} addToCart={addToCart} />
              }
            />

            {/* 🔍 Детали товара */}
            <Route
              path="/product/:id"
              element={<ProductDetailPage addToCart={addToCart} />}
            />

            {/* ℹ️ О нас */}
            <Route path="/aboutpage" element={<AboutPage />} />

            {/* 🛒 Корзина */}
            <Route
              path="/cart"
              element={
                <CartPage cartItems={cartItems} setCartItems={setCartItems} />
              }
            />

            {/* 💳 Оформление заказа */}
            <Route
              path="/checkout"
              element={
                <CheckoutPage
                  cartItems={cartItems}
                  setCartItems={setCartItems}
                />
              }
            />

            {/* 🔐 Вход */}
            <Route
              path="/login"
              element={
                user ? (
                  user.isAdmin ? (
                    <Navigate to="/admin" />
                  ) : (
                    <Navigate to="/" />
                  )
                ) : (
                  <LoginPage login={login} />
                )
              }
            />

            {/* 🧾 Регистрация */}
            <Route
              path="/register"
              element={
                user ? <Navigate to="/" /> : <RegisterPage login={login} />
              }
            />

            {/* 🛠 Админ-панель */}
            <Route
              path="/admin/*"
              element={
                user?.isAdmin ? (
                  <AdminPage
                    products={products}
                    addProduct={addProduct}
                    updateProduct={updateProduct}
                    deleteProduct={deleteProduct}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
