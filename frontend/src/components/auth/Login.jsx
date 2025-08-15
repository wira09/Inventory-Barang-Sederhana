//import hook react
import { useState, useContext } from "react";

//import hook useNavigate from react router dom
import { Link,useNavigate } from "react-router-dom";

//import services api
import Api from "../../services/api";

//import js-cookie
import Cookies from "js-cookie";

//import context
import { AuthContext } from "../../context/AuthContext";

/**
 * Komponen untuk menangani proses login
 */
const Login = () => {
  //navigate
  const navigate = useNavigate();

  //destructure context "setIsAuthenticated"
  const { setIsAuthenticated } = useContext(AuthContext);

  //define state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //define state validation
  const [validation, setValidation] = useState({ errors: [] });
  const [loginFailed, setLoginFailed] = useState({ message: "" });

  //function "login"
  const login = async (e) => {
    e.preventDefault();

    //call api login
    await Api.post("/api/login", {
      email: email,
      password: password,
    })
      .then((response) => {
        if (response.data && response.data.data) {
          //set token and user to cookie
          Cookies.set("token", response.data.data.token);
          Cookies.set("user", JSON.stringify(response.data.data.user));
          //assign true to state "isAuthenticated"
          setIsAuthenticated(true);
          //redirect ke halaman dashboard (ganti ke /user/index jika route /admin/dashboard tidak ada)
          navigate("/user/index", { replace: true });
        } else {
          setLoginFailed({ message: "Login gagal: response tidak sesuai." });
        }
      })
      .catch((error) => {
        //assign error to state "validation"
        setValidation(error.response.data);

        //assign error to state "loginFailed"
        setLoginFailed(error.response.data);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <form
        onSubmit={login}
        className="w-full max-w-sm p-8 bg-white rounded-lg shadow-md dark:bg-gray-800"
      >
        <h2 className="mb-6 text-2xl font-bold text-center text-gray-800 dark:text-white">
          Masuk ke Akun Anda
        </h2>
        {validation.errors && (
          <div className="text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 p-4 mb-4">
            {validation.errors.map((error, index) => (
              <p key={index}>
                {error.path} : {error.msg}
              </p>
            ))}
          </div>
        )}
        {loginFailed.message && (
          <div className="text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 p-4 mb-4">
            {loginFailed.message}
          </div>
        )}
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
            Belum punya akun?{" "}
          </span>
          <Link
            to="/register"
            className="text-sm text-blue-600 hover:underline dark:text-blue-400"
          >
            Daftar disini
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
