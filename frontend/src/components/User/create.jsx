// import navbar
import Navbar from "../navbar";
// import usestat and useeffect
import { useState, useEffect } from "react";
// import cookies
import Cookies from "js-cookie";
// import link
import { useNavigate, Link } from "react-router-dom";
//import services api
import Api from "../../services/api";

const create = () => {
  //useNavigate
  const navigate = useNavigate();
  //define state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //state validation
  const [validation, setValidation] = useState([]);

  //function "storeUser"
  const storeUser = async (e) => {
    e.preventDefault();
    //get token from cookies inside the function to ensure it's up-to-date
    const token = Cookies.get("token");
    //call api
    Api.defaults.headers.common["Authorization"] = token;
    await Api.post("/api/admin/users", {
      name: name,
      email: email,
      password: password,
    })
      .then(() => {
        //redirect ke halaman users
        navigate("/user/index");
      })
      .catch((error) => {
        //assign error to state validation
        setValidation(error.response.data);
      });
  };
  return (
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
          onSubmit={storeUser}
          className="w-full max-w-sm p-8 bg-white rounded-lg shadow-md"
        >
          <h2 className="mb-6 text-2xl font-bold text-center text-gray-900">
            Create User
          </h2>
          <div className="mb-5">
            <label
              htmlFor="name"
              className="block mb-2 text-sm font-medium text-gray-900 "
            >
              Your name
            </label>
            <input
              type="text"
              id="name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900 "
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
              placeholder="name@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900 "
            >
              Your password
            </label>
            <input
              type="password"
              id="password"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Save
          </button>
          <Link to="/user/index" className="ms-3 text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800">
            Cancel
          </Link>
        </form>
      </div>
    </div>
  );
};

export default create;
