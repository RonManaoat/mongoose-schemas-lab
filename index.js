// index.js

const mongoose = require("mongoose");
const connectDB = require("./db");

connectDB();

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
});

// Product Model
const Product = mongoose.model("Product", productSchema);

// Create Product Function
const createProduct = async () => {
  try {
    const product = new Product({
      name: "Laptop",
      price: 1200,
      description: "A high-performance laptop",
    });

    await product.save();

    console.log("Product saved successfully:", product);
  } catch (error) {
    console.error("Error saving product:", error);
  }
};

createProduct();
