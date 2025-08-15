// import navbar
import Navbar from "../navbar";
// import usestat and useeffect
import { useState, useEffect } from "react";
// import cookies
import Cookies from "js-cookie";
// import link
import { useNavigate, Link, useParams } from "react-router-dom";
//import services api
import Api from "../../services/api";
//get token from cookies
const token = Cookies.get("token");

const edit = () => {
  //useNavigate
  const navigate = useNavigate();

  //destruct ID
  const { id } = useParams();

  //define state
  const [nama, setNama] = useState("");
  const [stok, setStok] = useState("");
  const [harga, setHarga] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  //state validation
  const [validation, setValidation] = useState([]);

  //method fetchDetailUser
  const fetchDetailUser = async () => {
    //fetch data
    await Api.get(`/api/admin/barang/${id}`).then((response) => {
      //assign to state
      setNama(response.data.data.nama);
      setStok(response.data.data.stok);
      setHarga(response.data.data.harga);
      setDeskripsi(response.data.data.deskripsi);
    });
  };

  //hook useEffect
  useEffect(() => {
    //call method "fetchDetailUser"
    fetchDetailUser();
  }, []);

  //method "updatebarang"
  const updateBarang = async (e) => {
    e.preventDefault();

    //call api
    Api.defaults.headers.common["Authorization"] = token;
    await Api.put(`/api/admin/barang/${id}`, {
      nama: nama,
      stok: stok,
      harga: harga,
      deskripsi: deskripsi,
    })
      .then(() => {
        //redirect ke halaman barang
        navigate("/barang/index", { replace: true });
      })
      .catch((error) => {
        //assign error to state validation
        setValidation(error.response.data);
      });
  };
  return (
    <>
      <div>
        <Navbar />
        {/* Form to create a new user */}
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          {validation.errors && (
            <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">
              {validation.errors.map((error, index) => (
                <p key={index}>
                  {error.path} : {error.msg}
                </p>
              ))}
            </div>
          )}
          <form
            onSubmit={updateBarang}
            className="w-full max-w-sm p-8 bg-white rounded-lg shadow-md"
          >
            <h2 className="mb-6 text-2xl font-bold text-center text-gray-900">
              Create Barang
            </h2>
            <div className="mb-5">
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Nama Barang
              </label>
              <input
                type="text"
                id="name"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                placeholder="Masukkan nama barang"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
              />
            </div>
            <div className="mb-5">
              <label
                htmlFor="stok"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Stok
              </label>
              <input
                type="number"
                id="stok"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                value={stok}
                onChange={(e) => setStok(e.target.value)}
                required
              />
            </div>
            <div className="mb-5">
              <label
                htmlFor="harga"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Harga
              </label>
              <input
                type="number"
                id="harga"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                value={harga}
                onChange={(e) => setHarga(e.target.value)}
                required
              />
            </div>
            <div className="mb-5">
              <label
                htmlFor="deskripsi"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Deskripsi
              </label>
              <textarea
                id="deskripsi"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Save
            </button>
            <Link
              to="/barang/index"
              className="ms-3 text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800"
            >
              Cancel
            </Link>
          </form>
        </div>
      </div>
    </>
  );
};

export default edit;
