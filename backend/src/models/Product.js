const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  modelName: String,
  brand: String,
  price: Number,
  specs: Object,
  stock: Number,
});

module.exports = mongoose.model("Product", ProductSchema);
