import React from "react";
import { Routes, Route } from "react-router-dom";

// ===== Layouts =====
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

// ===== Frontend Pages =====
import Dashboard from "./pages/frontpages/Dashboard";
import ProductDetail from "./pages/frontpages/ProductDetail";
import Cart from "./pages/frontpages/Cart";
import Checkout from "./pages/frontpages/Checkout";

// ===== Admin Pages =====
import AdminDashboard from "./pages/adminpages/AdminDashboard";
import AboutPage from "./pages/adminpages/AboutPage";
import ProductForm from "./pages/adminpages/ProductForm";
import ProductEdit from "./pages/adminpages/ProductEdit";

// ===== Context Providers =====
import { ProductProvider } from "./utils/ProductContext";

export default function App() {
  return (
    // 🔹 Bungkus seluruh route dengan ProductProvider agar context bisa digunakan di semua halaman
    <ProductProvider>
      <Routes>
        {/* ===== FRONTEND ROUTES ===== */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
        </Route>

        {/* ===== ADMIN ROUTES ===== */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="add-product" element={<ProductForm />} />
          <Route path="edit-product/:id" element={<ProductEdit />} />
        </Route>
      </Routes>
    </ProductProvider>
  );
}
