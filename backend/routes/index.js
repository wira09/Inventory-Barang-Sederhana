//import express
const express = require("express");

//init express router
const router = express.Router();

//import register controller
const registerController = require("../controllers/RegisterController");

//import login controller
const loginController = require("../controllers/LoginController");

//import validate register and login
const { validateRegister, validateLogin } = require("../utils/validators/auth");

//import verifyToken
const verifyToken = require("../middlewares/auth");

//import user controller
const userController = require("../controllers/UserController");

//import validate user
const { validateUser } = require("../utils/validators/user");

// import barang controller
const barangController = require("../controllers/BarangController");

// import validate barang
const { validateBarang } = require("../utils/validators/barang");

//define route for register
router.post("/register", validateRegister, registerController.register);

//define route for login
router.post("/login", validateLogin, loginController.login);

//define route for user
router.get("/admin/users", verifyToken, userController.findUsers);

//define route for user create
router.post(
  "/admin/users",
  verifyToken,
  validateUser,
  userController.createUser
);

//define route for user by id
router.get("/admin/users/:id", verifyToken, userController.findUserById);

//define route for user update
router.put(
  "/admin/users/:id",
  verifyToken,
  validateUser,
  userController.updateUser
);

//define route for user delete
router.delete("/admin/users/:id", verifyToken, userController.deleteUser);

// define route for find barang
router.get("/admin/barang", barangController.findBarang);

// define route for barang create
router.post("/admin/barang", validateBarang, barangController.createBarang);

// define route for find barang by id
router.get("/admin/barang/:id", barangController.findBarangById);

// define route for barang update
router.put("/admin/barang/:id", validateBarang, barangController.updateBarang);

// define route for barang delete
router.delete("/admin/barang/:id", barangController.deleteBarang);

//export router
module.exports = router;
