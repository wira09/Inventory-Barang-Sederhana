//import express
const express = require("express");

//import prisma client
const prisma = require("../prisma/client");

// Import validationResult from express-validator
const { validationResult } = require("express-validator");

// function findBarang
const findBarang = async (req, res) => {
  try {
    //get all barang from database
    const barang = await prisma.barang.findMany({
      select: {
        id: true,
        nama: true,
        stok: true,
        harga: true,
        deskripsi: true,
        createdBy: true, // hanya tampilkan id user jika ada
        user: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        id: "desc",
      },
    });

    //send response
    res.status(200).send({
      success: true,
      message: "Get all barang successfully",
      data: barang,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};

// function createBarang
const createBarang = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    // Jika ada error, kembalikan error ke pengguna
    return res.status(422).json({
      success: false,
      message: "Validation error",
      errors: errors.array(),
    });
  }

  try {
    // Konversi harga ke string untuk Prisma Decimal
    const hargaValue = req.body.harga ? req.body.harga.toString() : "0";

    const barang = await prisma.barang.create({
      data: {
        nama: req.body.nama,
        stok: parseInt(req.body.stok),
        harga: hargaValue,
        deskripsi: req.body.deskripsi,
      },
    });

    res.status(201).send({
      success: true,
      message: "Barang created successfully",
      data: barang,
    });
  } catch (error) {
    // Tampilkan error detail untuk debugging
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// function find barang by id
const findBarangById = async (req, res) => {
  //get ID from params
  const { id } = req.params;

  try {
    //get barang by ID
    const barang = await prisma.barang.findUnique({
      where: {
        id: Number(id),
      },
      select: {
        id: true,
        nama: true,
        stok: true,
        harga: true,
        deskripsi: true,
      },
    });

    //send response
    res.status(200).send({
      success: true,
      message: `Get barang By ID :${id}`,
      data: barang,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};

// function update barang
const updateBarang = async (req, res) => {
  //get ID from params
  const { id } = req.params;

  // Periksa hasil validasi
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    // Jika ada error, kembalikan error ke pengguna
    return res.status(422).json({
      success: false,
      message: "Validation error",
      errors: errors.array(),
    });
  }

  try {
    //update barang
    const barang = await prisma.barang.update({
      where: {
        id: Number(id),
      },
      data: {
        nama: req.body.nama,
        stok: parseInt(req.body.stok),
        harga: req.body.harga,
        deskripsi: req.body.deskripsi,
      },
    });

    //send response
    res.status(200).send({
      success: true,
      message: "Barang updated successfully",
      data: barang,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};

//function deleteBarang
const deleteBarang = async (req, res) => {
  //get ID from params
  const { id } = req.params;

  try {
    //delete barang
    await prisma.barang.delete({
      where: {
        id: Number(id),
      },
    });

    //send response
    res.status(200).send({
      success: true,
      message: "Barang deleted successfully",
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  findBarang,
  createBarang,
  findBarangById,
  updateBarang,
  deleteBarang
};
