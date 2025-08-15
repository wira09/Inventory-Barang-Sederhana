// import navbar
import Navbar from "../navbar";
// import usestat and useeffect
import { useState, useEffect } from "react";
// import cookies
import Cookies from "js-cookie";
// import link
import { Link } from "react-router-dom";
//import services api
import Api from "../../services/api";

const index = () => {
  const [barangs, setBarangs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //define method "fetchDataBarangs"
  const fetchDataBarangs = async () => {
    try {
      setLoading(true);
      //get token from cookies
      const token = Cookies.get("token");

      if (token) {
        Api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const response = await Api.get("/api/admin/barang");
        setBarangs(response.data.data || response.data); // Menangani kemungkinan struktur data
        setError(null);
      } else {
        setError("Token tidak tersedia!");
      }
    } catch (error) {
      console.error("Error fetching barangs:", error);
      setError("Gagal memuat data barang: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // run hook useEffect
  useEffect(() => {
    fetchDataBarangs();
  }, []);

  //Fungsi untuk menghapus barang
  const deleteBarang = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus barang ini?")) {
      try {
        const token = Cookies.get("token");
        if (token) {
          Api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
          await Api.delete(`/api/admin/barang/${id}`);
          // Refresh data setelah menghapus
          fetchDataBarangs();
        }
      } catch (error) {
        console.error("Error deleting barang:", error);
        alert("Gagal menghapus barang: " + error.message);
      }
    }
  };

  return (
    <>
      <Navbar />
      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Daftar Barang</h2>
          <Link
            to="/barang/create"
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Tambah Barang
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-4">Memuat data...</div>
        ) : error ? (
          <div className="text-center py-4 text-red-500">{error}</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  No
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Stok
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Harga
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Deskripsi
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {barangs.length > 0 ? (
                barangs.map((barang, index) => (
                  <tr key={barang.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {barang.nama}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{barang.stok}</td>
                    <td className="px-6 py-4 text-gray-600">{barang.harga}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {barang.deskripsi}
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/barang/edit/${barang.id}`}
                        className="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        Edit
                      </Link>
                      <a
                        style={{ cursor: "pointer" }}
                        onClick={() => deleteBarang(barang.id)}
                        className="ms-3 text-red-600 hover:text-red-800 hover:underline"
                      >
                        Hapus
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    <div className="text-red-500 py-4">
                      Data Belum Tersedia!
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default index;
