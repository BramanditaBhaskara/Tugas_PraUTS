import React, { useState, useEffect } from "react";
import { useProducts } from "../../utils/ProductContext";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const {
    products,
    pagination,
    isLoading,
    isError,
    filters,
    setFilters,
    deleteProduct,
    getCategories, // ✅ dari context
  } = useProducts();

  const [search, setSearch] = useState(filters.search || "");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Gagal memuat kategori:", error);
      }
    };
    fetchCategories();
  }, []);


  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Terjadi kesalahan saat memuat produk.</p>;

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ ...filters, search, page: 1 });
  };

  const handleCategoryChange = (e) => {
    setFilters({ ...filters, category: e.target.value, page: 1 });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Daftar Produk</h1>

      {/* 🔹 FILTER BAR */}
      <form onSubmit={handleSearch} className="flex items-center gap-2 mb-4">
        {/* Dropdown kategori */}
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value, page: 1 })}
          className="border px-3 py-1 rounded"
        >
          <option value="">Semua Kategori</option>
          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.category_id}>
              {cat.category}
            </option>
          ))}
        </select>


        {/* Input pencarian */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari produk..."
          className="border px-3 py-1 rounded w-64"
        />

        {/* Tombol cari */}
        <button
          type="submit"
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Cari
        </button>
      </form>

      {/* 🔹 TABEL PRODUK */}
      <div className="bg-white p-6 rounded shadow">
        <table className="min-w-full border text-center">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">#</th>
              <th className="border p-2">Gambar</th>
              <th className="border p-2">Nama Produk</th>
              <th className="border p-2">Harga</th>
              <th className="border p-2">Stok</th>
              <th className="border p-2">Kategori</th>
              <th className="border p-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products && products.length > 0 ? (
              products.map((product, index) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="border p-2">{index + 1}</td>

                  {/* Kolom Gambar */}
                  <td className="border p-2">
                    {product.img_url ? (
                      <img
                        src={product.img_url}
                        alt={product.name}
                        className="w-16 h-16 object-cover mx-auto rounded"
                        onError={(e) =>
                          (e.target.src =
                            "https://via.placeholder.com/64?text=No+Image")
                        }
                      />
                    ) : (
                      <span className="text-gray-400 italic">Tidak ada</span>
                    )}
                  </td>

                  <td className="border p-2">{product.name}</td>
                  <td className="border p-2">
                    Rp {Number(product.price).toLocaleString("id-ID")}
                  </td>
                  <td className="border p-2">{product.stock}</td>
                  <td className="border p-2">{product.category?.name || "-"}</td>

                  <td className="border p-2 space-x-2">
                    <Link
                      to={`/admin/edit-product/${product.id}`}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => {
                        if (confirm("Hapus produk ini?")) {
                          deleteProduct.mutate(product.id);
                        }
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="border p-2 text-gray-500 italic">
                  Belum ada produk
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🔹 PAGINATION */}
      <div className="flex justify-center mt-4 gap-2">
        <button
          onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
          disabled={pagination.current_page <= 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Halaman {pagination.current_page} dari {pagination.last_page}
        </span>
        <button
          onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
          disabled={pagination.current_page >= pagination.last_page}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
