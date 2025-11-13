import { useState, useEffect } from "react";
import productsData from "../../data/products.json";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);

  // Ambil data dari file JSON saat komponen dimuat
  useEffect(() => {
    setProducts(productsData);
  }, []);

  // Fungsi untuk hapus produk
  const handleDelete = (id) => {
    const updated = products.filter((item) => item.id !== id);
    setProducts(updated);
  };

  return (
    <div className="p-6 w-full">
      <h2 className="text-2xl font-bold mb-4">Kelola Produk</h2>

      {products.length === 0 ? (
        <p>Tidak ada produk.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border p-2">Gambar</th>
              <th className="border p-2">Nama Produk</th>
              <th className="border p-2">Kategori</th>
              <th className="border p-2">Harga</th>
              <th className="border p-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="border p-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>
                <td className="border p-2">{item.title}</td>
                <td className="border p-2">{item.category}</td>
                <td className="border p-2">
                  Rp {item.price.toLocaleString("id-ID")}
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => alert("Edit produk belum diimplementasikan")}
                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2 hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
