
const Product = require("../models/Product");

// Create a new product
const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      image,
      stock,
    } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      category,
      image,
      stock,
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getAllProducts = async (req, res) => {
    try {
      const products = await Product.find();
  
      res.status(200).json({
        count: products.length,
        products,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };
  

module.exports = { createProduct,getAllProducts };
