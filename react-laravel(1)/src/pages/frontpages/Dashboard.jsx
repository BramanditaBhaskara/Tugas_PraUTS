import React, { useEffect, useState } from "react";
import apiClient from "../../utils/apiClient";
import ProductCard from "../../components/ProductCard";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await apiClient.get(`/public/products?search=${search}`);
      setProducts(res.data.data);
    } catch (error) {
      console.error("Gagal memuat produk:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search]);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">🛍️ Produk Kami</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-64"
        />
      </div>

      {isLoading ? (
        <p className="text-center text-gray-500">Memuat produk...</p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-500">Tidak ada produk ditemukan.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
