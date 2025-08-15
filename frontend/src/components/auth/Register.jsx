// Import Link dan useNavigate dari react-router-dom
import { Link, useNavigate } from "react-router-dom";
// import useState dari react
import { useState } from "react";
// import api
import Api from "../../services/api";

const Register = () => {
  //navigate
  const navigate = useNavigate();

  //define state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //define state validation
  const [validation, setValidation] = useState([]);

  //function "register"
  const register = async (e) => {
    e.preventDefault();

    //call api register
    await Api.post("/api/register", {
      name: name,
      email: email,
      password: password,
    })
      .then(() => {
        //redirect ke halaman login
        navigate("/login");
      })
      .catch((error) => {
        //assign error to state "validation"
        setValidation(error.response.data);
      });
  };
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <form
          onSubmit={register}
          className="w-full max-w-sm p-8 bg-white rounded-lg shadow-md dark:bg-gray-800"
        >
          <h2 className="mb-6 text-2xl font-bold text-center text-gray-800 dark:text-white">
            Daftar Untuk Akun Anda
          </h2>
          {validation.errors && (
            <div
              className="text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 p-4 mb-4"
              role="alert"
            >
              {validation.errors.map((error, index) => (
                <p key={index}>
                  {error.path} : {error.msg}
                </p>
              ))}
            </div>
          )}
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Nama
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              placeholder="Masukkan nama Anda"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Alamat Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              placeholder="contoh@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Kata Sandi
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-700 dark:hover:bg-blue-800"
          >
            Masuk
          </button>

          <div className="mt-4 text-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Sudah punya akun?{" "}
            </span>
            <Link
              to="/"
              className="text-sm text-blue-600 hover:underline dark:text-blue-400"
            >
              Masuk disini
            </Link>
          </div>
        </form>
      </div>
    </>
  );
};

export default Register;
