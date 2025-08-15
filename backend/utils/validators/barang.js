const { body } = require("express-validator");

const validateBarang = [
  body("nama").notEmpty().withMessage("Nama barang harus diisi").trim(),
  body("stok")
    .notEmpty()
    .withMessage("Stok harus diisi")
    .isNumeric()
    .withMessage("Stok harus berupa angka"),
  body("harga")
    .notEmpty()
    .withMessage("Harga harus diisi")
    .isNumeric()
    .withMessage("Harga harus berupa angka"),
  body("deskripsi").notEmpty().withMessage("Deskripsi harus diisi").trim(),
];

module.exports = {
  validateBarang,
};
