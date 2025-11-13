import React, { useEffect, useState } from "react";
import apiClient from "../utils/apiClient";

export default function UserProducts() {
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

      {/* Search bar */}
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
            <div
              key={product.id}
              className="border rounded-lg p-4 shadow hover:shadow-md transition"
            >
              <img
                src={product.img_url}
                alt={product.name}
                className="w-full h-48 object-cover rounded"
                onError={(e) => (e.target.src = "https://via.placeholder.com/300x300?text=No+Image")}
              />
              <h2 className="font-semibold mt-2">{product.name}</h2>
              <p className="text-gray-600 text-sm">
                {product.category?.name || "-"}
              </p>
              <p className="text-blue-600 font-bold mt-1">
                Rp {Number(product.price).toLocaleString("id-ID")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
