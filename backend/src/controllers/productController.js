const Product = require("../models/Product");

exports.addProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).send("Error adding product");
  }
};

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};
