export default function Checkout() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Checkout</h2>
      <form className="max-w-md mx-auto space-y-4">
        <div>
          <label className="block font-medium">Nama Lengkap</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            placeholder="Masukkan nama"
          />
        </div>
        <div>
          <label className="block font-medium">Alamat</label>
          <textarea
            className="w-full border p-2 rounded"
            placeholder="Masukkan alamat lengkap"
          ></textarea>
        </div>
        <div>
          <label className="block font-medium">Metode Pembayaran</label>
          <select className="w-full border p-2 rounded">
            <option>Transfer Bank</option>
            <option>COD (Bayar di Tempat)</option>
            <option>e-Wallet</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-600"
        >
          Konfirmasi Pesanan
        </button>
      </form>
    </div>
  );
}
