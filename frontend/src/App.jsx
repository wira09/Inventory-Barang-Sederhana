import "./App.css";

//import BrowserRouter dari react router
import { BrowserRouter, Routes, Route } from "react-router-dom";
//import AuthProvider
import { AuthProvider } from "./context/AuthContext";
// import Auth Login & Register
import Login from "./components/auth/login.jsx";
import Register from "./components/auth/Register.jsx";
// Import User
import UserIndex from "./components/User/index.jsx";
import UserCreate from "./components/User/create.jsx";
import UserEdit from "./components/User/edit.jsx";
// Import Barang
import BarangIndex from "./components/Barang/index.jsx";
import BarangCreate from "./components/Barang/create.jsx";
import BarangEdit from "./components/Barang/edit.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Route Auth */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Route User */}
          <Route path="/user/index" element={<UserIndex />} />
          <Route path="/user/create" element={<UserCreate />} />
          <Route path="/user/edit/:id" element={<UserEdit />} />
          {/* Route Barang */}
          <Route path="/barang/index" element={<BarangIndex />} />
          <Route path="/barang/create" element={<BarangCreate />} />
          <Route path="/barang/edit/:id" element={<BarangEdit />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
