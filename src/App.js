// src/App.jsx
import "./App.css";
import React from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "react-use-cart"; // Importer CartProvider
import Home from "./Frontend/Composants/general/Home.jsx";
import Login from "./Frontend/Composants/utilisateur/Login.jsx";
import Register from "./Frontend/Composants/utilisateur/Register.jsx";
import ProductsListing from "./Frontend/Composants/general/ProductsListing.jsx";
import Cart from "./Frontend/Composants/general/Cart.jsx";
import DashboardClient from "./Frontend/Composants/utilisateur/DashboardClient.jsx";
import DashboardAgriculteur from "./Frontend/Composants/utilisateur/DashboardAgriculteur.jsx";
import AddProduct from "./Frontend/Composants/products/AddProduct.jsx";
import ProductsPage from "./Frontend/Composants/products/ProductsPage.jsx";

function App() {
  return (
    <div className="App">
      <CartProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/prodruits" element={<ProductsListing />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/client-dashboard" element={<DashboardClient />} />
              <Route path="/agriculteur-dashboard" element={<DashboardAgriculteur />} />
              <Route path="/addproduct" element={<AddProduct />} />
              <Route path="/prodruitspage" element={<ProductsPage />} />
            </Routes>
          </Router>
      </CartProvider>
    </div>
  );
}

export default App;
