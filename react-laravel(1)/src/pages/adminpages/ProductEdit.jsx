import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../../utils/ProductContext";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, updateProduct, getCategories } = useProducts();

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category_id: "",
    price: "",
    stock: "",
    img: null,
  });
  const [preview, setPreview] = useState(null);

  // Ambil data produk
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setFormData({
          name: data.name,
          description: data.description,
          category_id: data.category_id,
          price: data.price,
          stock: data.stock,
          img: null,
        });
        setPreview(data.img_url);
      } catch (error) {
        console.error("Gagal memuat data produk:", error);
      }
    };
    fetchProduct();
  }, [id]);

  // Ambil kategori
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Gagal memuat kategori:", error);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Handler input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handler file
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, img: file }));
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) formDataToSend.append(key, value);
      });

      await updateProduct({ id, formData: formDataToSend });
      alert("Produk berhasil diperbarui!");
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Gagal memperbarui produk:", error);
      alert("Terjadi kesalahan saat memperbarui produk.");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit Produk</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
        <div>
          <label className="block font-semibold">Nama Produk</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div>
          <label className="block font-semibold">Deskripsi</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label className="block font-semibold">Kategori</label>
          {loadingCategories ? (
            <p className="text-gray-500">Memuat Kategori...</p>
          ) : (
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            >
              <option value="">Pilih Kategori</option>
              {categories.map((cat) => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.category}
                </option>
              ))}
            </select>
          )}
        </div>

        <div>
          <label className="block font-semibold">Harga</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div>
          <label className="block font-semibold">Stok</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div>
          <label className="block font-semibold">Gambar Produk</label>
          {preview && (
            <img src={preview} alt="Preview" className="w-24 h-24 object-cover mb-2 rounded" />
          )}
          <input
            type="file"
            name="img"
            onChange={handleFileChange}
            accept="image/*"
            className="border p-2 w-full rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Simpan Perubahan
        </button>
      </form>
    </div>
  );
}
