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

const Index = () => {
  const [user, setUser] = useState(null);
  //ini state "users"
  const [users, setUsers] = useState([]);

  //define method "fetchDataUsers"
  const fetchDataUsers = async () => {
    //get token from cookies inside the function to ensure it's up-to-date
    const token = Cookies.get("token");

    if (token) {
      //set authorization header with token
      Api.defaults.headers.common["Authorization"] = token;

      //fetch data from API with Axios
      try {
        const response = await Api.get("/api/admin/users");
        //assign response data to state "users"
        setUsers(response.data.data);
      } catch (error) {
        console.error("There was an error fetching the users!", error);
      }
    } else {
      console.error("Token is not available!");
    }
  };

  //run hook useEffect
  useEffect(() => {
    // Ambil data user login dari cookies
    const userData = Cookies.get("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
    //call method "fetchDataUsers"
    fetchDataUsers();
  }, []);

  //define method "deleteUser"
  const deleteUser = async (id) => {
    //get token from cookies inside the function to ensure it's up-to-date
    const token = Cookies.get("token");

    if (
      token &&
      window.confirm("Apakah anda yakin ingin menghapus pengguna ini?")
    ) {
      //set authorization header with token
      Api.defaults.headers.common["Authorization"] = token;

      try {
        //fetch data from API with Axios
        await Api.delete(`/api/admin/users/${id}`);

        //call method "fetchDataUsers"
        fetchDataUsers();
      } catch (error) {
        console.error("There was an error deleting the user!", error);
      }
    } else {
      console.error("Token is not available!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Card */}
        <div className="mb-8 p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <h5 className="mb-2 text-2xl font-bold text-gray-800">
            Selamat datang
          </h5>
          <p className="text-lg text-gray-600">{user ? user.name : "-"}</p>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Daftar Pengguna
            </h2>
            <Link
              to="/user/create"
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Tambah Pengguna
            </Link>
          </div>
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
                  Email
                </th>
                <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/user/edit/${user.id}`}
                        className="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        Edit
                      </Link>
                      <a
                        style={{ cursor: "pointer" }}
                        onClick={() => deleteUser(user.id)}
                        className="ms-3 text-red-600 hover:text-red-800 hover:underline"
                      >
                        Hapus
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">
                    <div className="text-red-500 py-4">
                      Data Belum Tersedia!
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Index;
