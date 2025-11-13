import React from "react";
import { useCart } from "../../utils/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart, totalItems } = useCart();

  // Hitung total harga
  const totalHarga = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-center">🛒 Keranjang Belanja</h1>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-500">
          <p>Keranjang masih kosong.</p>
          <Link
            to="/"
            className="text-blue-600 hover:underline block mt-2"
          >
            Belanja sekarang →
          </Link>
        </div>
      ) : (
        <>
          <table className="min-w-full border text-center">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Gambar</th>
                <th className="border p-2">Nama Produk</th>
                <th className="border p-2">Harga</th>
                <th className="border p-2">Jumlah</th>
                <th className="border p-2">Subtotal</th>
                <th className="border p-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="border p-2">
                    <img
                      src={item.img_url || "https://via.placeholder.com/60?text=No+Img"}
                      alt={item.name}
                      className="w-16 h-16 object-cover mx-auto rounded"
                    />
                  </td>
                  <td className="border p-2">{item.name}</td>
                  <td className="border p-2">
                    Rp {Number(item.price).toLocaleString("id-ID")}
                  </td>
                  <td className="border p-2">{item.quantity}</td>
                  <td className="border p-2 font-semibold">
                    Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                  </td>
                  <td className="border p-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* RINGKASAN TOTAL */}
          <div className="flex justify-between items-center mt-6">
            <p className="text-lg font-semibold">
              Total Item: <span className="font-bold">{totalItems}</span>
            </p>
            <p className="text-lg font-semibold">
              Total Harga:{" "}
              <span className="font-bold text-green-600">
                Rp {totalHarga.toLocaleString("id-ID")}
              </span>
            </p>
          </div>

          <div className="text-right mt-4">
            <Link
              to="/checkout"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Lanjut ke Checkout →
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
