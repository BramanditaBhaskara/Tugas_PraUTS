import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../utils/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center">
      <img
        src={product.img_url || "https://via.placeholder.com/150?text=No+Image"}
        alt={product.name}
        className="w-40 h-40 object-cover rounded mb-2"
      />
      <h2 className="font-semibold">{product.name}</h2>
      <p className="text-gray-600">
        Rp {Number(product.price).toLocaleString("id-ID")}
      </p>

      <div className="mt-3 flex flex-col gap-2 w-full">
        <button
          onClick={() => addToCart(product)}
          className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700"
        >
          Tambah ke Keranjang
        </button>

        <Link
          to={`/product/${product.id}`}
          className="text-blue-600 hover:underline text-sm text-center"
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}
