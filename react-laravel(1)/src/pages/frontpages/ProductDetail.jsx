import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProducts } from "../../utils/ProductContext";
import { useCart } from "../../utils/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductById(id);

        // Cek apakah data berbentuk { data: {...} } atau langsung {...}
        const productData = res?.data ? res.data : res;

        setProduct(productData);
      } catch (error) {
        console.error("Gagal memuat produk:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <p className="text-center text-gray-500 mt-10 animate-pulse">
        Memuat produk...
      </p>
    );
  }

  if (!product) {
    return (
      <p className="text-center text-red-500 mt-10">
        Produk tidak ditemukan.
      </p>
    );
  }

  // Buat URL gambar aman
  const imageUrl = product.img
    ? `http://127.0.0.1:8000/storage/${product.img}`
    : "https://via.placeholder.com/300x200?text=No+Image";

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
      <img
        src={imageUrl}
        alt={product.name}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />

      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-700 mb-4">{product.description}</p>
      <p className="text-xl font-semibold text-green-600 mb-6">
        Rp {Number(product.price).toLocaleString("id-ID")}
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Tambah ke Keranjang
        </button>

        <Link
          to="/"
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded"
        >
          Kembali
        </Link>
      </div>
    </div>
  );
}
